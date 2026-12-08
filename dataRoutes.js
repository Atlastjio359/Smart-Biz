const express = require('express');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  uploadData,
  getData,
  getDataById,
  deleteData
} = require('../controllers/dataController');

const router = express.Router();

router.post('/upload', protect, upload.single('file'), uploadData);
router.get('/', protect, getData);
router.get('/:id', protect, getDataById);
router.delete('/:id', protect, deleteData);

module.exports = router;