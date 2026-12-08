const mongoose = require('mongoose');

const businessDataSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dataType: {
    type: String,
    enum: ['sales', 'customer', 'inventory', 'marketing', 'financial'],
    required: true
  },
  source: {
    type: String,
    enum: ['csv', 'excel', 'google_sheets', 'api', 'manual'],
    required: true
  },
  fileName: {
    type: String
  },
  records: [{
    date: Date,
    amount: Number,
    product: String,
    category: String,
    quantity: Number,
    customerId: String,
    customerName: String,
    orderId: String,
    status: String
  }],
  metadata: {
    totalRecords: Number,
    dateRange: {
      start: Date,
      end: Date
    },
    columns: [String],
    summary: {
      totalSales: Number,
      averageOrderValue: Number,
      totalOrders: Number,
      topProducts: [String]
    }
  },
  processed: {
    type: Boolean,
    default: false
  },
  processedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

businessDataSchema.index({ userId: 1, dataType: 1 });
businessDataSchema.index({ userId: 1, createdAt: -1 });
businessDataSchema.index({ 'records.date': 1 });

module.exports = mongoose.model('BusinessData', businessDataSchema);