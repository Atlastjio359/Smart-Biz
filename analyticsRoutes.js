const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getDashboardAnalytics,
  getSalesTrends,
  getAlerts,
  updateAlert,
  getAlertStats
} = require('../controllers/analyticsController');

const router = express.Router();

router.get('/dashboard', protect, getDashboardAnalytics);
router.get('/trends', protect, getSalesTrends);
router.get('/alerts', protect, getAlerts);
router.get('/alerts/stats', protect, getAlertStats);
router.put('/alerts/:id', protect, updateAlert);

module.exports = router;