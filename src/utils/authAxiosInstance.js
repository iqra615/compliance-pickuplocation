// services/authAxiosInstance.js
import axios from 'axios'
import { getGetBackendServerLink } from './baseUrls'

// Axios instance for authentication-related APIs
const authAxiosInstance = axios.create({
  baseURL: getGetBackendServerLink(),
  headers: {
    'Content-Type': 'application/json'
  }
})

authAxiosInstance.interceptors.request.use(
  config => {
    return config
  },
  error => {
    return Promise.reject(error)
  }
)
authAxiosInstance.interceptors.response.use(
  response => {
    return response
  },
  error => {
    return Promise.reject(error)
  }
)

export default authAxiosInstance
