/** Complaint Service — API calls for complaint CRUD, search, filter */
import api from './api';

const complaintService = {
  create: (data) => api.post('/complaints', data),
  getAll: (params) => api.get('/complaints', { params }),
  getById: (id) => api.get(`/complaints/${id}`),
  update: (id, data) => api.put(`/complaints/${id}`, data),
  delete: (id) => api.delete(`/complaints/${id}`),
  search: (location) => api.get('/complaints/search', { params: { location } }),
  filter: (params) => api.get('/complaints/filter', { params }),
  getStats: () => api.get('/complaints/stats'),
};

export default complaintService;
