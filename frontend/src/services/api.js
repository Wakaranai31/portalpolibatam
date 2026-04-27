import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth
export const authAPI = {
  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  getProfile: () => api.get('/profile'),
  updateProfile: (data) => api.put('/profile', data),
}

// Services
export const serviceAPI = {
  getAll: (params) => api.get('/services', { params }),
  getById: (id) => api.get(`/services/${id}`),
}

// Divisions
export const divisionAPI = {
  getAll: (params) => api.get('/divisions', { params }),
}

// Favorites
export const favoriteAPI = {
  getAll: () => api.get('/favorites'),
  toggle: (data) => api.post('/favorites', data),
  updateCategory: (id, data) => api.put(`/favorites/${id}`, data),
  remove: (id) => api.delete(`/favorites/${id}`),
}

// Categories
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
}

// Custom Links
export const customLinkAPI = {
  getAll: () => api.get('/custom-links'),
  create: (data) => api.post('/custom-links', data),
  update: (id, data) => api.put(`/custom-links/${id}`, data),
  remove: (id) => api.delete(`/custom-links/${id}`),
}

// Admin
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  updateUserRole: (id, data) => api.put(`/admin/users/${id}/role`, data),
  createService: (data) => api.post('/admin/services', data),
  updateService: (id, data) => api.put(`/admin/services/${id}`, data),
  deleteService: (id) => api.delete(`/admin/services/${id}`),
  createDivision: (data) => api.post('/admin/divisions', data),
  updateDivision: (id, data) => api.put(`/admin/divisions/${id}`, data),
  deleteDivision: (id) => api.delete(`/admin/divisions/${id}`),
}

export default api
