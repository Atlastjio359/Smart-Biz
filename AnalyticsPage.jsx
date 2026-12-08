import React from 'react';
import Insights from '../components/analytics/Insights';
import AnomalyDetection from '../components/analytics/AnomalyDetection';
import Recommendations from '../components/analytics/Recommendations';

const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-gray-600 mt-1">
            AI-powered insights and predictions for your business
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Insights />
        <AnomalyDetection />
      </div>

      <Recommendations />
    </div>
  );
};

export default AnalyticsPage;