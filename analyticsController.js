const BusinessData = require('../models/BusinessData');
const Prediction = require('../models/Prediction');
const Alert = require('../models/Alert');

exports.getDashboardAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const dataStats = await BusinessData.aggregate([
      { $match: { userId } },
      { $group: {
        _id: '$dataType',
        count: { $sum: 1 },
        totalRecords: { $sum: '$metadata.totalRecords' }
      }}
    ]);
    
    const predictionStats = await Prediction.aggregate([
      { $match: { userId } },
      { $group: {
        _id: null,
        total: { $sum: 1 },
        avgMae: { $avg: '$metrics.mae' },
        avgR2: { $avg: '$metrics.r2' }
      }}
    ]);
    
    const recentActivity = await Prediction.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('dataId', 'fileName');
    
    const pendingAlerts = await Alert.countDocuments({
      userId,
      status: 'new'
    });
    
    const revenueData = await BusinessData.aggregate([
      { $match: { userId, dataType: 'sales' } },
      { $unwind: '$records' },
      { $group: {
        _id: null,
        totalRevenue: { $sum: '$records.amount' },
        totalOrders: { $sum: 1 }
      }}
    ]);
    
    res.json({
      success: true,
      data: {
        dataStats,
        predictionStats: predictionStats[0] || { total: 0, avgMae: 0, avgR2: 0 },
        recentActivity,
        pendingAlerts,
        revenue: revenueData[0] || { totalRevenue: 0, totalOrders: 0 }
      }
    });
  } catch (error) {
    console.error('Dashboard analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics'
    });
  }
};

exports.getSalesTrends = async (req, res) => {
  try {
    const { period = 'monthly', startDate, endDate } = req.query;
    
    const match = { userId: req.user._id };
    if (startDate && endDate) {
      match['records.date'] = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    let dateFormat;
    switch(period) {
      case 'daily': dateFormat = '%Y-%m-%d'; break;
      case 'weekly': dateFormat = '%Y-%U'; break;
      case 'monthly': dateFormat = '%Y-%m'; break;
      default: dateFormat = '%Y-%m';
    }
    
    const trends = await BusinessData.aggregate([
      { $match: match },
      { $unwind: '$records' },
      { $group: {
        _id: {
          date: { $dateToString: { format: dateFormat, date: '$records.date' } }
        },
        sales: { $sum: '$records.amount' },
        orders: { $sum: 1 },
        averageOrderValue: { $avg: '$records.amount' }
      }},
      { $sort: { '_id.date': 1 } }
    ]);
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Sales trends error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching trends'
    });
  }
};

exports.getAlerts = async (req, res) => {
  try {
    const { status, severity, limit = 20, page = 1 } = req.query;
    
    const query = { userId: req.user._id };
    if (status) query.status = status;
    if (severity) query.severity = severity;
    
    const alerts = await Alert.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Alert.countDocuments(query);
    
    res.json({
      success: true,
      data: alerts,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching alerts'
    });
  }
};

exports.updateAlert = async (req, res) => {
  try {
    const { status } = req.body;
    
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { 
        status,
        ...(status === 'read' && { readAt: Date.now() }),
        ...(status === 'resolved' && { resolvedAt: Date.now() })
      },
      { new: true }
    );
    
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found'
      });
    }
    
    res.json({
      success: true,
      data: alert
    });
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating alert'
    });
  }
};

exports.getAlertStats = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const stats = await Alert.aggregate([
      { $match: { userId } },
      { $group: {
        _id: '$status',
        count: { $sum: 1 }
      }}
    ]);
    
    const severityStats = await Alert.aggregate([
      { $match: { userId } },
      { $group: {
        _id: '$severity',
        count: { $sum: 1 }
      }}
    ]);
    
    res.json({
      success: true,
      data: {
        byStatus: stats,
        bySeverity: severityStats,
        total: await Alert.countDocuments({ userId })
      }
    });
  } catch (error) {
    console.error('Alert stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching alert statistics'
    });
  }
};