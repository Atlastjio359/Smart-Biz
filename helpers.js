const crypto = require('crypto');

exports.generateRandomString = (length = 8) => {
  return crypto.randomBytes(length).toString('hex');
};

exports.calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return (value / total) * 100;
};

exports.formatCurrency = (amount, currency = '₹') => {
  return `${currency}${amount.toFixed(2)}`;
};

exports.formatDate = (date, format = 'dd/MM/yyyy') => {
  if (!date) return 'N/A';
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

exports.groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key] || 'undefined';
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
};

exports.calculateStats = (numbers) => {
  if (!numbers || numbers.length === 0) {
    return { min: 0, max: 0, avg: 0, sum: 0, count: 0 };
  }
  
  const sum = numbers.reduce((a, b) => a + b, 0);
  return {
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    avg: sum / numbers.length,
    sum,
    count: numbers.length
  };
};

exports.getTimePeriods = (period = 'monthly') => {
  const now = new Date();
  const periods = {
    daily: { days: 1, label: 'Day' },
    weekly: { days: 7, label: 'Week' },
    monthly: { days: 30, label: 'Month' },
    quarterly: { days: 90, label: 'Quarter' },
    yearly: { days: 365, label: 'Year' }
  };
  return periods[period] || periods.monthly;
};

exports.sanitizeInput = (input) => {
  if (typeof input === 'string') {
    return input.trim().replace(/[<>]/g, '');
  }
  if (Array.isArray(input)) {
    return input.map(item => this.sanitizeInput(item));
  }
  if (typeof input === 'object' && input !== null) {
    const sanitized = {};
    for (const [key, value] of Object.entries(input)) {
      sanitized[key] = this.sanitizeInput(value);
    }
    return sanitized;
  }
  return input;
};

exports.sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

exports.isValidEmail = (email) => {
  const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
};