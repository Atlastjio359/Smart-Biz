import React, { useState, useEffect } from 'react';
import { predictionService } from '../../services/api';
import toast from 'react-hot-toast';

const Insights = () => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const response = await predictionService.getLatestInsights();
      setInsights(response.data.data);
    } catch (error) {
      toast.error('Failed to load insights');
    } finally {
      setLoading(false);
    }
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

  if (!insights) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body text-center py-12 text-gray-500">
          <p>No insights available yet.</p>
          <p className="text-sm">Upload data and generate predictions to see insights.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">AI Insights</h2>
        
        <div className="stats shadow w-full">
          <div className="stat">
            <div className="stat-title">Total Predictions</div>
            <div className="stat-value text-primary">{insights.summary?.totalPredictions || 0}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Pending Alerts</div>
            <div className={`stat-value ${insights.summary?.pendingAlerts > 0 ? 'text-error' : 'text-success'}`}>
              {insights.summary?.pendingAlerts || 0}
            </div>
          </div>
          <div className="stat">
            <div className="stat-title">Latest Prediction</div>
            <div className="stat-value text-secondary">
              {insights.summary?.latestPredictionDate ? 
                new Date(insights.summary.latestPredictionDate).toLocaleDateString() : 
                'N/A'}
            </div>
          </div>
        </div>

        {insights.predictions && (
          <div className="mt-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Model Performance</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              <div className="bg-base-200 p-3 rounded-lg">
                <p className="text-sm text-gray-500">MAE</p>
                <p className="text-xl font-bold">{insights.predictions.metrics?.mae?.toFixed(2) || 'N/A'}</p>
              </div>
              <div className="bg-base-200 p-3 rounded-lg">
                <p className="text-sm text-gray-500">RMSE</p>
                <p className="text-xl font-bold">{insights.predictions.metrics?.rmse?.toFixed(2) || 'N/A'}</p>
              </div>
              <div className="bg-base-200 p-3 rounded-lg">
                <p className="text-sm text-gray-500">R²</p>
                <p className="text-xl font-bold">{insights.predictions.metrics?.r2?.toFixed(2) || 'N/A'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Insights;