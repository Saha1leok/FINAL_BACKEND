import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout')
};

// Users API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  updatePreferences: (data) => api.put('/users/preferences', data),
  updateHealthInfo: (data) => api.put('/users/health-info', data),
  addFavoriteRestaurant: (id) => api.post(`/users/favorites/restaurant/${id}`),
  addFavoritePharmacy: (id) => api.post(`/users/favorites/pharmacy/${id}`),
  addFavoriteShop: (id) => api.post(`/users/favorites/shop/${id}`)
};

// Restaurants API
export const restaurantAPI = {
  getAll: (params) => api.get('/restaurants', { params }),
  getById: (id) => api.get(`/restaurants/${id}`),
  getMenu: (id) => api.get(`/restaurants/${id}/menu`),
  searchByCuisine: (cuisine) => api.get(`/restaurants/search/cuisine/${cuisine}`),
  addReview: (id, data) => api.post(`/restaurants/${id}/reviews`, data)
};

// Pharmacies API
export const pharmacyAPI = {
  getAll: (params) => api.get('/pharmacies', { params }),
  getById: (id) => api.get(`/pharmacies/${id}`),
  getMedicines: (id) => api.get(`/pharmacies/${id}/medicines`),
  search: (data) => api.post('/pharmacies/search', data),
  addReview: (id, data) => api.post(`/pharmacies/${id}/reviews`, data)
};

// Shops API
export const shopAPI = {
  getAll: (params) => api.get('/shops', { params }),
  getById: (id) => api.get(`/shops/${id}`),
  getProducts: (id) => api.get(`/shops/${id}/products`),
  filterByDiet: (data) => api.post('/shops/filter-by-diet', data),
  search: (data) => api.post('/shops/search', data),
  addReview: (id, data) => api.post(`/shops/${id}/reviews`, data)
};

// Orders API
export const orderAPI = {
  create: (data) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  rate: (id, data) => api.post(`/orders/${id}/rate`, data),
  cancel: (id) => api.post(`/orders/${id}/cancel`)
};

// Search API
export const searchAPI = {
  searchAll: (query) => api.get(`/search/all/${query}`),
  searchRestaurants: (query) => api.get(`/search/restaurants/${query}`),
  searchPharmacies: (query) => api.get(`/search/pharmacies/${query}`),
  searchShops: (query) => api.get(`/search/shops/${query}`)
};

// AI Recommendations API
export const recommendationAPI = {
  getRestaurants: (data) => api.post('/recommendations/restaurants', data),
  getPharmacy: (data) => api.post('/recommendations/pharmacy', data),
  getShops: (data) => api.post('/recommendations/shops', data)
};

// AI Chat API
export const aiAPI = {
  chat: (data) => api.post('/ai/chat', data),
  analyzeSymptoms: (data) => api.post('/ai/analyze-symptoms', data),
  getDietaryRecommendation: (data) => api.post('/ai/dietary-recommendation', data),
  getRecipeSuggestion: (data) => api.post('/ai/recipe-suggestion', data)
};

export default api;
