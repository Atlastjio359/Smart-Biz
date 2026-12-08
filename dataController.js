const BusinessData = require('../models/BusinessData');
const dataProcessingService = require('../services/dataProcessingService');
const fs = require('fs');
const csv = require('csv-parser');
const XLSX = require('xlsx');

exports.uploadData = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }

    const { dataType } = req.body;
    const filePath = req.file.path;
    const fileType = req.file.mimetype;
    
    let records = [];
    
    if (fileType === 'text/csv') {
      records = await processCSV(filePath);
    } else if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
               fileType === 'application/vnd.ms-excel') {
      records = await processExcel(filePath);
    } else if (fileType === 'application/json') {
      const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      records = Array.isArray(jsonData) ? jsonData : [jsonData];
    }

    const cleanedData = await dataProcessingService.cleanData(records, dataType);
    const metadata = await dataProcessingService.calculateMetadata(cleanedData, dataType);

    const businessData = await BusinessData.create({
      userId: req.user._id,
      dataType,
      source: req.body.source || 'csv',
      fileName: req.file.originalname,
      records: cleanedData,
      metadata,
      processed: true,
      processedAt: Date.now()
    });

    fs.unlinkSync(filePath);

    res.status(201).json({
      success: true,
      data: businessData,
      message: 'Data uploaded and processed successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({
      success: false,
      message: 'Error processing file: ' + error.message
    });
  }
};

const processCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
};

const processExcel = (filePath) => {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet);
};

exports.getData = async (req, res) => {
  try {
    const { dataType, limit = 50, page = 1 } = req.query;
    
    const query = { userId: req.user._id };
    if (dataType) query.dataType = dataType;
    
    const data = await BusinessData.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await BusinessData.countDocuments(query);
    
    res.json({
      success: true,
      data,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching data'
    });
  }
};

exports.getDataById = async (req, res) => {
  try {
    const data = await BusinessData.findOne({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Data not found'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Get data by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching data'
    });
  }
};

exports.deleteData = async (req, res) => {
  try {
    const data = await BusinessData.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Data not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Data deleted successfully'
    });
  } catch (error) {
    console.error('Delete data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting data'
    });
  }
};