import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', 
});


API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getStats = () => API.get('/admin/stats');
export const getStores = () => API.get('/stores');
export const submitRating = (data) => API.post('/ratings', data);
export const getStoreRatings = (storeId) => API.get(`/ratings/${storeId}`);
export const addStore = (data) => API.post('/stores', data);
export const deleteStore = (id) => API.delete(`/stores/${id}`);

