const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['sales_drop', 'stock_alert', 'anomaly', 'prediction', 'system', 'inventory'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['new', 'read', 'acknowledged', 'resolved'],
    default: 'new'
  },
  metadata: {
    dataId: mongoose.Schema.Types.ObjectId,
    predictionId: mongoose.Schema.Types.ObjectId,
    actualValue: Number,
    expectedValue: Number,
    deviation: Number,
    actionItems: [String]
  },
  readAt: {
    type: Date
  },
  resolvedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

alertSchema.index({ userId: 1, status: 1, createdAt: -1 });
alertSchema.index({ userId: 1, severity: 1 });

module.exports = mongoose.model('Alert', alertSchema);