const Prediction = require('../models/Prediction');
const BusinessData = require('../models/BusinessData');
const Alert = require('../models/Alert');
const mlService = require('../services/mlService');

exports.generatePredictions = async (req, res) => {
  try {
    const { dataId, modelType = 'xgboost', forecastPeriod = 30 } = req.body;

    const data = await BusinessData.findOne({
      _id: dataId,
      userId: req.user._id
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Data not found'
      });
    }

    const existingPrediction = await Prediction.findOne({
      userId: req.user._id,
      dataId,
      modelType,
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    });

    if (existingPrediction) {
      return res.json({
        success: true,
        data: existingPrediction,
        message: 'Predictions already generated recently'
      });
    }

    const mlData = data.records.map(record => ({
      date: record.date,
      sales: record.amount || record.sales || 0,
      ...record
    }));

    const predictionResult = await mlService.predict({
      data: mlData,
      modelType,
      forecastPeriod
    });

    const prediction = await Prediction.create({
      userId: req.user._id,
      dataId: data._id,
      modelType,
      predictions: predictionResult.predictions.map(p => ({
        date: new Date(p.date),
        predictedValue: p.value,
        lowerBound: p.lower_bound,
        upperBound: p.upper_bound,
        confidenceInterval: p.confidence_interval
      })),
      metrics: predictionResult.metrics,
      parameters: {
        forecastPeriod,
        features: predictionResult.features || [],
        hyperparameters: predictionResult.hyperparameters || {}
      },
      anomalyDetected: predictionResult.anomalies || [],
      recommendations: predictionResult.recommendations || []
    });

    if (predictionResult.anomalies && predictionResult.anomalies.length > 0) {
      await createAnomalyAlerts(req.user._id, predictionResult.anomalies, prediction._id);
    }

    if (predictionResult.recommendations && predictionResult.recommendations.length > 0) {
      await createRecommendationAlerts(req.user._id, predictionResult.recommendations, prediction._id);
    }

    res.status(201).json({
      success: true,
      data: prediction
    });
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating predictions: ' + error.message
    });
  }
};

const createAnomalyAlerts = async (userId, anomalies, predictionId) => {
  const alerts = anomalies.map(anomaly => ({
    userId,
    type: 'anomaly',
    title: `Anomaly Detected: ${anomaly.severity} severity`,
    message: anomaly.description || `Unusual pattern detected on ${anomaly.date}`,
    severity: anomaly.severity === 'high' ? 'high' : anomaly.severity === 'medium' ? 'medium' : 'low',
    metadata: {
      predictionId,
      actualValue: anomaly.actual_value,
      expectedValue: anomaly.predicted_value,
      deviation: anomaly.deviation
    }
  }));

  await Alert.insertMany(alerts);
};

const createRecommendationAlerts = async (userId, recommendations, predictionId) => {
  const alerts = recommendations.map(rec => ({
    userId,
    type: rec.type === 'inventory' ? 'inventory' : 'prediction',
    title: `Recommendation: ${rec.type}`,
    message: rec.message,
    severity: rec.priority || 'medium',
    metadata: {
      predictionId,
      actionItems: rec.actionItems || []
    }
  }));

  await Alert.insertMany(alerts);
};

exports.getPredictions = async (req, res) => {
  try {
    const { dataId, limit = 10, page = 1 } = req.query;
    
    const query = { userId: req.user._id };
    if (dataId) query.dataId = dataId;
    
    const predictions = await Prediction.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .populate('dataId', 'fileName dataType');
    
    const total = await Prediction.countDocuments(query);
    
    res.json({
      success: true,
      data: predictions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get predictions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching predictions'
    });
  }
};

exports.getPredictionById = async (req, res) => {
  try {
    const prediction = await Prediction.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).populate('dataId', 'fileName dataType records');
    
    if (!prediction) {
      return res.status(404).json({
        success: false,
        message: 'Prediction not found'
      });
    }
    
    res.json({
      success: true,
      data: prediction
    });
  } catch (error) {
    console.error('Get prediction by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching prediction'
    });
  }
};

exports.getLatestInsights = async (req, res) => {
  try {
    const latestPredictions = await Prediction.findOne({
      userId: req.user._id
    }).sort({ createdAt: -1 }).populate('dataId', 'fileName dataType');
    
    const recentAlerts = await Alert.find({
      userId: req.user._id,
      status: 'new'
    }).sort({ createdAt: -1 }).limit(10);
    
    res.json({
      success: true,
      data: {
        predictions: latestPredictions,
        alerts: recentAlerts,
        summary: {
          totalPredictions: await Prediction.countDocuments({ userId: req.user._id }),
          pendingAlerts: await Alert.countDocuments({ userId: req.user._id, status: 'new' }),
          latestPredictionDate: latestPredictions ? latestPredictions.createdAt : null
        }
      }
    });
  } catch (error) {
    console.error('Get latest insights error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching insights'
    });
  }
};