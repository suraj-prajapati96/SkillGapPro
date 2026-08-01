// src/api/axiosInstance.js
import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

// Inject JWT from Clerk on every request
axiosInstance.interceptors.request.use(async (config) => {
  try {
    // Clerk token available via window.__clerk_token (set in main.jsx or useEffect)
    const token = window.__clerkToken
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch {}
  return config
})

axiosInstance.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) window.location.href = '/login'
    return Promise.reject(err)
  }
)

export default axiosInstance
