import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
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

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
};

// Cases API
export const casesAPI = {
  getAll: (params) => api.get('/cases', { params }),
  getById: (id) => api.get(`/cases/${id}`),
  create: (caseData) => api.post('/cases', caseData),
  addEntry: (caseId, entryData) => api.post(`/cases/${caseId}/entries`, entryData),
  getEntries: (caseId) => api.get(`/cases/${caseId}/entries`),
  updateStatus: (caseId, statusData) => api.put(`/cases/${caseId}/status`, statusData),
};

// Evidence API - FIXED: Added uploadFile function
export const evidenceAPI = {
  create: (evidenceData) => api.post('/evidence', evidenceData),
  getByCase: (caseId) => api.get(`/evidence/case/${caseId}`),
  getByQR: (qrData) => api.get(`/evidence/qr/${qrData}`),
  uploadFile: (evidenceId, formData) => api.post(`/evidence/${evidenceId}/upload`, formData, {
    headers: { 
      'Content-Type': 'multipart/form-data',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  }),
  updateLocation: (evidenceId, locationData) => api.put(`/evidence/${evidenceId}/location`, locationData),
  deleteFile: (evidenceId, fileId) => api.delete(`/evidence/${evidenceId}/files/${fileId}`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getReminders: () => api.get('/dashboard/reminders'),
  getActivities: () => api.get('/dashboard/activities'),
};

export default api;