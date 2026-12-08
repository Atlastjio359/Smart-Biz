import React, { useState, useEffect } from 'react';
import { predictionService } from '../../services/api';
import toast from 'react-hot-toast';

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const response = await predictionService.getLatestInsights();
      const data = response.data.data;
      if (data?.predictions?.recommendations) {
        setRecommendations(data.predictions.recommendations);
      }
    } catch (error) {
      toast.error('Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      inventory: '📦',
      pricing: '💰',
      marketing: '📣',
      staffing: '👥',
      general: '💡'
    };
    return icons[type] || '💡';
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'badge-error',
      medium: 'badge-warning',
      low: 'badge-info'
    };
    return <span className={`badge ${styles[priority] || 'badge-ghost'}`}>{priority}</span>;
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
        <h2 className="card-title">AI Recommendations</h2>
        
        {recommendations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No recommendations available</p>
            <p className="text-sm">Run predictions to get AI-powered recommendations</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 rounded-lg border bg-base-200">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getTypeIcon(rec.type)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold capitalize">{rec.type}</span>
                      {getPriorityBadge(rec.priority)}
                    </div>
                    <p className="mt-1">{rec.message}</p>
                    {rec.actionItems && rec.actionItems.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm font-medium text-gray-600">Action Items:</p>
                        <ul className="list-disc list-inside text-sm text-gray-500 mt-1">
                          {rec.actionItems.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;