import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { analyticsService, predictionService } from '../../services/api';
import toast from 'react-hot-toast';
import KPICards from './KPICards';
import SalesChart from './SalesChart';
import PredictionChart from './PredictionChart';

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, insightsRes] = await Promise.all([
        analyticsService.getDashboardAnalytics(),
        predictionService.getLatestInsights()
      ]);
      
      setAnalytics(analyticsRes.data.data);
      setInsights(insightsRes.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your business today.
          </p>
        </div>
        <button className="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          Generate Report
        </button>
      </div>

      {analytics && (
        <KPICards 
          revenue={analytics.revenue}
          predictions={analytics.predictionStats}
          alerts={analytics.pendingAlerts}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Sales Trends</h2>
            <SalesChart />
          </div>
        </div>
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Predictions</h2>
            <PredictionChart />
          </div>
        </div>
      </div>

      {insights && insights.alerts && insights.alerts.length > 0 && (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Recent Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.alerts.slice(0, 4).map((alert, index) => (
                <div key={index} className={`alert ${
                  alert.severity === 'high' ? 'alert-error' :
                  alert.severity === 'medium' ? 'alert-warning' :
                  'alert-info'
                }`}>
                  <div className="flex-1">
                    <h3 className="font-bold">{alert.title}</h3>
                    <p className="text-sm">{alert.message}</p>
                    <span className="text-xs opacity-70">
                      {new Date(alert.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;