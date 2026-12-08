const { format, parseISO } = require('date-fns');

class DataProcessingService {
  async cleanData(records, dataType) {
    let cleaned = records.map(record => {
      const normalized = this.normalizeFields(record);
      const cleanedRecord = this.handleMissingValues(normalized);
      
      if (cleanedRecord.date) {
        cleanedRecord.date = this.parseDate(cleanedRecord.date);
      }
      
      if (cleanedRecord.amount) {
        cleanedRecord.amount = parseFloat(cleanedRecord.amount) || 0;
      }
      if (cleanedRecord.quantity) {
        cleanedRecord.quantity = parseInt(cleanedRecord.quantity) || 0;
      }
      
      return cleanedRecord;
    });
    
    cleaned = this.removeDuplicates(cleaned);
    
    if (dataType === 'sales') {
      cleaned = this.removeOutliers(cleaned, 'amount');
    }
    
    return cleaned;
  }

  normalizeFields(record) {
    const normalized = {};
    const fieldMap = {
      'sales': 'amount',
      'revenue': 'amount',
      'price': 'amount',
      'qty': 'quantity',
      'product_name': 'product',
      'category_name': 'category',
      'customer_name': 'customerName',
      'order_date': 'date',
      'transaction_date': 'date'
    };
    
    for (const [key, value] of Object.entries(record)) {
      const normalizedKey = fieldMap[key.toLowerCase()] || key.toLowerCase();
      normalized[normalizedKey] = value;
    }
    
    return normalized;
  }

  handleMissingValues(record) {
    const cleaned = { ...record };
    
    if (!cleaned.amount) cleaned.amount = 0;
    if (!cleaned.quantity) cleaned.quantity = 0;
    if (!cleaned.product) cleaned.product = 'Unknown';
    if (!cleaned.category) cleaned.category = 'Uncategorized';
    
    return cleaned;
  }

  parseDate(dateValue) {
    try {
      const date = new Date(dateValue);
      if (!isNaN(date.getTime())) {
        return date;
      }
      
      const formats = ['dd/MM/yyyy', 'MM/dd/yyyy', 'yyyy-MM-dd'];
      for (const formatStr of formats) {
        try {
          return parseISO(dateValue);
        } catch (e) {
          continue;
        }
      }
      
      return new Date();
    } catch (error) {
      return new Date();
    }
  }

  removeDuplicates(records) {
    const seen = new Set();
    return records.filter(record => {
      const key = JSON.stringify(record);
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  removeOutliers(records, field, threshold = 3) {
    const values = records.map(r => r[field]).filter(v => v !== undefined && v !== null);
    if (values.length === 0) return records;
    
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const stdDev = Math.sqrt(
      values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length
    );
    
    return records.filter(record => {
      const value = record[field];
      if (value === undefined || value === null) return true;
      const zScore = Math.abs((value - mean) / stdDev);
      return zScore <= threshold;
    });
  }

  async calculateMetadata(records, dataType) {
    const metadata = {
      totalRecords: records.length,
      columns: Object.keys(records[0] || {}),
      dateRange: {
        start: null,
        end: null
      },
      summary: {}
    };
    
    const dates = records
      .map(r => r.date)
      .filter(d => d)
      .sort((a, b) => a - b);
    
    if (dates.length > 0) {
      metadata.dateRange.start = dates[0];
      metadata.dateRange.end = dates[dates.length - 1];
    }
    
    if (dataType === 'sales') {
      const amounts = records.map(r => r.amount).filter(v => v !== undefined && v !== null);
      if (amounts.length > 0) {
        metadata.summary.totalSales = amounts.reduce((a, b) => a + b, 0);
        metadata.summary.averageOrderValue = metadata.summary.totalSales / amounts.length;
        metadata.summary.totalOrders = amounts.length;
        metadata.summary.maxSale = Math.max(...amounts);
        metadata.summary.minSale = Math.min(...amounts);
      }
    }
    
    return metadata;
  }
}

module.exports = new DataProcessingService();