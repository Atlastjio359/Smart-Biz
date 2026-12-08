const axios = require('axios');
require('dotenv').config();

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

class MLService {
  constructor() {
    this.baseUrl = ML_SERVICE_URL;
    this.timeout = 30000;
  }

  async predict({ data, modelType = 'xgboost', forecastPeriod = 30 }) {
    try {
      const response = await axios.post(`${this.baseUrl}/predict`, {
        data,
        modelType,
        forecastPeriod
      }, {
        timeout: this.timeout
      });
      
      return response.data;
    } catch (error) {
      console.error('ML Service error:', error.response?.data || error.message);
      throw new Error('Error calling ML service: ' + error.message);
    }
  }

  async getModelInfo() {
    try {
      const response = await axios.get(`${this.baseUrl}/models`, {
        timeout: this.timeout
      });
      return response.data;
    } catch (error) {
      console.error('ML Service model info error:', error.message);
      throw new Error('Error fetching model information');
    }
  }

  async trainModel({ data, modelType }) {
    try {
      const response = await axios.post(`${this.baseUrl}/train`, {
        data,
        modelType
      }, {
        timeout: this.timeout * 2
      });
      return response.data;
    } catch (error) {
      console.error('ML Service training error:', error.message);
      throw new Error('Error training model');
    }
  }

  async healthCheck() {
    try {
      const response = await axios.get(`${this.baseUrl}/health`, {
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      return { status: 'unavailable' };
    }
  }
}

module.exports = new MLService();