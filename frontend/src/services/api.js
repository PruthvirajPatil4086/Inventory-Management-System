import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const productApi = {
  getAll: (search) => api.get('/products', { params: search ? { search } : {} }),
  add: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const supplierApi = {
  getAll: () => api.get('/suppliers'),
  add: (data) => api.post('/suppliers', data),
};

export const purchaseOrderApi = {
  getAll: () => api.get('/purchase-orders'),
  create: (data) => api.post('/purchase-orders', data),
};

export const salesApi = {
  record: (data) => api.post('/sales', data),
  getMonthlySummary: () => api.get('/reports/sales/monthly'),
  getTopProducts: () => api.get('/reports/sales/top-products'),
  getCategoryDistribution: () => api.get('/reports/category-distribution'),
};

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
};

export default api;
