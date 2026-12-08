import React, { useState, useEffect } from 'react';
import { predictionService } from '../../services/api';
import toast from 'react-hot-toast';

const AnomalyDetection = () => {
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnomalies();
  }, []);

  const fetchAnomalies = async () => {
    try {
      const response = await predictionService.getLatestInsights();
      const data = response.data.data;
      if (data?.predictions?.anomalyDetected) {
        setAnomalies(data.predictions.anomalyDetected);
      }
    } catch (error) {
      toast.error('Failed to load anomalies');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityBadge = (severity) => {
    const styles = {
      high: 'badge-error',
      medium: 'badge-warning',
      low: 'badge-info'
    };
    return <span className={`badge ${styles[severity] || 'badge-ghost'}`}>{severity}</span>;
  };

  if (loading) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body flex justify-center items-center h-48">
          <div className="loading loading-spinner loading-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Anomaly Detection</h2>
        
        {anomalies.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No anomalies detected</p>
            <p className="text-sm">Your data looks healthy!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {anomalies.map((anomaly, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                anomaly.severity === 'high' ? 'border-error bg-error/5' :
                anomaly.severity === 'medium' ? 'border-warning bg-warning/5' :
                'border-info bg-info/5'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{anomaly.description || 'Anomaly detected'}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Date: {new Date(anomaly.date).toLocaleDateString()}
                    </p>
                    <div className="flex gap-4 mt-2 text-sm">
                      <span>Actual: {anomaly.actualValue}</span>
                      <span>Expected: {anomaly.predictedValue}</span>
                      <span>Deviation: {anomaly.deviation?.toFixed(2)}</span>
                    </div>
                  </div>
                  {getSeverityBadge(anomaly.severity)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnomalyDetection;