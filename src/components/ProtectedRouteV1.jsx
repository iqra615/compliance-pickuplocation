'use client'
import Cookies from 'js-cookie'
import { useEffect, useState } from 'react'

const ProtectedRouteV1 = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isAuthorized, setIsAuthorized] = useState(false)

  const restrictedPaths = ['']

  // Function to check if the token is expired
  const isTokenExpired = token => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1])) // Decode JWT payload
      const expirationTime = payload.exp * 1000 // Convert to milliseconds
      return Date.now() > expirationTime // Return true if the token is expired
    } catch (e) {
      return true // If any error occurs during decoding, consider the token invalid
    }
  }

  useEffect(() => {
    const token = Cookies.get('authToken')

    const userInfo = JSON.parse(localStorage.getItem('userInfo')) // Get user info (optional)

    if (token && userInfo && userInfo?.allowedCompliance) {
      if (window.location.pathname === '/login') {
        // window.location.href = '/'
      }
      setIsAuthenticated(true) // Token is valid and not expired
    } else {
      // // Redirect to login if token is missing, invalid, or expired
      // if (window.location.pathname !== '/login') {
      //   window.location.href = '/login'
      // } else {
      //   setIsAuthenticated(true) // Stay on login page
      // }
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      } else {
        setIsAuthenticated(true)
      }
    }
  }, [])

  // Only render children if the user is authenticated
  // return isAuthenticated && (isAuthorized || !restrictedPaths.some(path => window.location.pathname.startsWith(path)))
  //   ? children
  //   : null

  return isAuthenticated ? children : null
}

export default ProtectedRouteV1
