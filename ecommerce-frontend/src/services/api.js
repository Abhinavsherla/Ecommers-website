import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Attach JWT to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const login    = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);

// ─── Products ─────────────────────────────────────────────────────────────────
export const getProducts       = (params) => API.get('/products', { params });
export const getProductById    = (id)     => API.get(`/products/${id}`);
export const createProduct     = (data)   => API.post('/products', data);
export const updateProduct     = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct     = (id)     => API.delete(`/products/${id}`);

// ─── Profile ──────────────────────────────────────────────────────────────────
export const getProfile        = ()       => API.get('/profile');
export const updateProfile     = (data)   => API.put('/profile', data);
export const changePassword    = (data)   => API.put('/change-password', data);

// ─── Admin ────────────────────────────────────────────────────────────────────
export const getAllUsers        = ()       => API.get('/admin/users');
export const deleteUser        = (id)     => API.delete(`/admin/users/${id}`);

export default API;
