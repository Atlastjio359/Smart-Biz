const express = require('express');
const { protect } = require('../middleware/auth');
const { generateReport } = require('../controllers/reportController');

const router = express.Router();

router.post('/generate', protect, generateReport);

module.exports = router;