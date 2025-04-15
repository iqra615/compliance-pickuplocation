'use client'

import { categoryControlledRoutes, publicRoutes, VerticalMenuRoutes } from '@/data/navigation/verticalMenuData'
import { cleanRoute } from '@/utils/contants/constants'
import Cookies from 'js-cookie'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

const ProtectedRouteV1 = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isAuthorized, setIsAuthorized] = useState(false)

  const { userInfo } = useSelector(state => state.authUser)

  useEffect(() => {
    const checkAccess = async () => {
      const token = Cookies.get('authToken')
      if (token && userInfo && userInfo?.allowedCompliance) {
        if (window.location.pathname === VerticalMenuRoutes.LOGIN.ROOT) {
          window.location.href = '/'
          return
        }
        if (window.location.pathname === VerticalMenuRoutes.OTHERS.UNAUTH) {
          setIsAuthorized(true)
          return
        }

        // const { teller } = userInfo

        let currentPathV1 = cleanRoute(window.location.pathname)

        let hasAdminAccess = await new Promise(resolve => {
          resolve(publicRoutes.includes(currentPathV1))
        })

        const hasCategoryAccess = await new Promise(resolve => {
          resolve(
            Object.keys(categoryControlledRoutes).some(
              categoryKey =>
                categoryControlledRoutes[categoryKey].includes(currentPathV1) &&
                userInfo?.compliance?.category?.includes(categoryKey)
            )
          )
        })

        if (hasAdminAccess || hasCategoryAccess) {
          setIsAuthorized(true)
          setIsAuthenticated(true)
        } else {
          window.location.href = VerticalMenuRoutes.OTHERS.UNAUTH
        }
      } else {
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        } else {
          setIsAuthenticated(true) // Stay on login page
        }
      }
    }
    checkAccess()
    // const userInfo = JSON.parse(localStorage.getItem('userInfo')) // Get user info (optional)
  }, [])

  return isAuthenticated || isAuthorized ? children : null
}

export default ProtectedRouteV1

// 'use client'
// import Cookies from 'js-cookie'
// import { useEffect, useState } from 'react'

// const ProtectedRouteV1 = ({ children }) => {

//   const [isAuthenticated, setIsAuthenticated] = useState(false)
//   const [isAuthorized, setIsAuthorized] = useState(false)

//   const restrictedPaths = ['']

//   // Function to check if the token is expired
//   const isTokenExpired = token => {
//     try {
//       const payload = JSON.parse(atob(token.split('.')[1])) // Decode JWT payload
//       const expirationTime = payload.exp * 1000 // Convert to milliseconds
//       return Date.now() > expirationTime // Return true if the token is expired
//     } catch (e) {
//       return true // If any error occurs during decoding, consider the token invalid
//     }
//   }

//   useEffect(() => {
//     const token = Cookies.get('authToken')

//     const userInfo = JSON.parse(localStorage.getItem('userInfo')) // Get user info (optional)

//     if (token && userInfo && userInfo?.allowedCompliance) {
//       if (window.location.pathname === '/login') {
//         // window.location.href = '/'
//       }
//       setIsAuthenticated(true) // Token is valid and not expired
//     } else {
//       // // Redirect to login if token is missing, invalid, or expired
//       // if (window.location.pathname !== '/login') {
//       //   window.location.href = '/login'
//       // } else {
//       //   setIsAuthenticated(true) // Stay on login page
//       // }
//       if (window.location.pathname !== '/login') {
//         window.location.href = '/login'
//       } else {
//         setIsAuthenticated(true)
//       }
//     }
//   }, [])

//   // Only render children if the user is authenticated
//   // return isAuthenticated && (isAuthorized || !restrictedPaths.some(path => window.location.pathname.startsWith(path)))
//   //   ? children
//   //   : null

//   return isAuthenticated ? children : null
// }

// export default ProtectedRouteV1
