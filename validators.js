const { body, param, query } = require('express-validator');

exports.validateRegister = [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name cannot exceed 50 characters'),
  body('email')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number'),
  body('companyName')
    .optional()
    .isLength({ max: 100 }).withMessage('Company name cannot exceed 100 characters'),
  body('businessType')
    .optional()
    .isIn(['retail', 'restaurant', 'clinic', 'ecommerce', 'other'])
    .withMessage('Invalid business type'),
  body('role')
    .optional()
    .isIn(['admin', 'analyst', 'viewer'])
    .withMessage('Invalid role')
];

exports.validateLogin = [
  body('email')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
];

exports.validateDataUpload = [
  body('dataType')
    .isIn(['sales', 'customer', 'inventory', 'marketing', 'financial'])
    .withMessage('Invalid data type'),
  body('source')
    .optional()
    .isIn(['csv', 'excel', 'google_sheets', 'api', 'manual'])
    .withMessage('Invalid source')
];

exports.validatePrediction = [
  body('dataId')
    .isMongoId().withMessage('Invalid data ID'),
  body('modelType')
    .optional()
    .isIn(['xgboost', 'random_forest', 'arima', 'ensemble'])
    .withMessage('Invalid model type'),
  body('forecastPeriod')
    .optional()
    .isInt({ min: 1, max: 365 })
    .withMessage('Forecast period must be between 1 and 365 days')
];

exports.validateId = [
  param('id')
    .isMongoId().withMessage('Invalid ID format')
];

exports.validatePagination = [
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be at least 1')
];

exports.validateDateRange = [
  query('startDate')
    .optional()
    .isISO8601().withMessage('Invalid start date format'),
  query('endDate')
    .optional()
    .isISO8601().withMessage('Invalid end date format')
];