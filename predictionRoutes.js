const express = require('express');
const { protect } = require('../middleware/auth');
const {
  generatePredictions,
  getPredictions,
  getPredictionById,
  getLatestInsights
} = require('../controllers/predictionController');

const router = express.Router();

router.post('/', protect, generatePredictions);
router.get('/', protect, getPredictions);
router.get('/latest/insights', protect, getLatestInsights);
router.get('/:id', protect, getPredictionById);

module.exports = router;