import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const dataService = {
  uploadData: (formData) => api.post('/data/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getData: (params) => api.get('/data', { params }),
  getDataById: (id) => api.get(`/data/${id}`),
  deleteData: (id) => api.delete(`/data/${id}`),
};

export const predictionService = {
  generatePredictions: (data) => api.post('/predictions', data),
  getPredictions: (params) => api.get('/predictions', { params }),
  getPredictionById: (id) => api.get(`/predictions/${id}`),
  getLatestInsights: () => api.get('/predictions/latest/insights'),
};

export const analyticsService = {
  getDashboardAnalytics: () => api.get('/analytics/dashboard'),
  getSalesTrends: (params) => api.get('/analytics/trends', { params }),
  getAlerts: (params) => api.get('/analytics/alerts', { params }),
  updateAlert: (id, data) => api.put(`/analytics/alerts/${id}`, data),
};

export default api;