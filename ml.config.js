module.exports = {
  mlServiceUrl: process.env.ML_SERVICE_URL || 'http://localhost:5001',
  models: ['xgboost', 'random_forest', 'arima'],
  defaultModel: 'xgboost',
  forecastPeriod: 30,
  features: ['month', 'year', 'day_of_week', 'day_of_month', 'quarter'],
  confidenceInterval: 0.85,
  timeout: 30000, // 30 seconds
  retryAttempts: 3
};