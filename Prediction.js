const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dataId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BusinessData',
    required: true
  },
  modelType: {
    type: String,
    enum: ['xgboost', 'random_forest', 'arima', 'ensemble'],
    required: true
  },
  predictions: [{
    date: Date,
    predictedValue: Number,
    lowerBound: Number,
    upperBound: Number,
    confidenceInterval: Number
  }],
  metrics: {
    mae: Number,
    rmse: Number,
    mape: Number,
    r2: Number
  },
  parameters: {
    forecastPeriod: Number,
    features: [String],
    hyperparameters: Object
  },
  anomalyDetected: [{
    date: Date,
    actualValue: Number,
    predictedValue: Number,
    deviation: Number,
    severity: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    description: String
  }],
  recommendations: [{
    type: {
      type: String,
      enum: ['inventory', 'pricing', 'marketing', 'staffing', 'general']
    },
    message: String,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    actionItems: [String],
    createdAt: Date
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    default: () => new Date(+new Date() + 30*24*60*60*1000)
  }
}, {
  timestamps: true
});

predictionSchema.index({ userId: 1, createdAt: -1 });
predictionSchema.index({ userId: 1, 'predictions.date': 1 });
predictionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Prediction', predictionSchema);