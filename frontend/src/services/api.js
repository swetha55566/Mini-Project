import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: { 'Content-Type': 'application/json' }
})

// Attach token when available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export async function registerUser({ full_name, email, username, password }) {
  const res = await api.post('/api/auth/register/', {
    full_name, email, username, password
  })
  return res.data
}

export async function loginUser({ username, password }) {
  const res = await api.post('/api/auth/login/', { username, password })
  return res.data  // contains access/refresh
}

export default api
