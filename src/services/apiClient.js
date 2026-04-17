import axios from 'axios'
import { CONFIG } from '../config'

const apiClient = axios.create({
  timeout: CONFIG.CACHE.TIMEOUT || 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      throw new Error('Location not found')
    }
    if (error.response?.status === 401) {
      throw new Error('Invalid API key')
    }
    if (error.response?.status === 429) {
      throw new Error('Too many requests. Please try again later')
    }
    throw new Error(error.message || 'Network error')
  }
)

export default apiClient