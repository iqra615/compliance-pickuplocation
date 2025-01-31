// src/services/axiosInstance.js
import axios from 'axios'
// import { CURRENT_ENVIRONMENT, LIVE_AUTH_DOMAIN, LOCAL_AUTH_DOMAIN, LOCAL_DEV_ENVIRONMENT } from './baseUrls'
import Cookies from 'js-cookie'
import { logoutV1 } from './helpers'

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://dev04.orbitmoney.com/', // Replace with your API URL
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
})

// Add a request interceptor to include token in every request
axiosInstance.interceptors.request.use(
  config => {
    // Get token from localStorage
    const token = Cookies.get('authToken')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// You can also add a response interceptor if needed (e.g., for handling errors globally)
axiosInstance.interceptors.response.use(
  response => {
    return response
  },
  error => {
    // Handle errors like unauthorized or token expiry globally
    if (error.response.status === 401) {
      logoutV1()
      // if (typeof window !== 'undefined') {
      //   if (CURRENT_ENVIRONMENT == LOCAL_DEV_ENVIRONMENT) {
      //     window.location.href = LOCAL_AUTH_DOMAIN
      //   } else {
      //     window.location.href = LIVE_AUTH_DOMAIN
      //   }
      // }
    }
    return Promise.reject(error)
  }
)

export default axiosInstance
