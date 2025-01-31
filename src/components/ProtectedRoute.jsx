// 'use client'
// import { setUserInfoReducer } from '@/redux/user/slice'
// import {
//   COMPLIANCE_REDIRECT_URL,
//   CURRENT_ENVIRONMENT,
//   LIVE_AUTH_DOMAIN,
//   LOCAL_AUTH_DOMAIN,
//   LOCAL_DEV_ENVIRONMENT,
//   TELLER_REDIRECT_URL
// } from '@/utils/baseUrls'
// import { logout } from '@/utils/helpers'
// import Cookies from 'js-cookie'
// import { useEffect, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'

// const ProtectedRoute = ({ children }) => {
//   const { userInfo } = useSelector(state => state.authUser)
//   const dispatch = useDispatch()

//   const base_url = CURRENT_ENVIRONMENT
//   const [isAuthenticated, setIsAuthenticated] = useState(false)
//   const [isAuthorized, setIsAuthorized] = useState(false)

//   const restrictedPaths = []

//   useEffect(() => {
//     const token = Cookies.get('authToken')
//     let userData = null

//     const userInCookies = Cookies.get('userInfo')

//     if (userInCookies) {
//       userData = JSON.parse(userInCookies)
//     }

//     if (token && userData && userData?.allowedCompliance) {
//       const { compliance } = userData
//       if (!userInfo) {
//         dispatch(setUserInfoReducer(userData))
//       }
//       setIsAuthenticated(true)
//       const isAdmin = compliance?.authorization?.includes('ADMINISTRATOR')

//       setIsAuthorized(isAdmin)
//       const currentPath = window.location.pathname
//       if (restrictedPaths.some(path => currentPath.startsWith(path))) {
//         if (!isAdmin) {
//           window.location.href = '/not-found'
//         }
//       }
//     } else {
//       if (base_url == LOCAL_DEV_ENVIRONMENT) {
//         window.location.href = LOCAL_AUTH_DOMAIN + `/home?redirectUrl=${COMPLIANCE_REDIRECT_URL}`
//       } else {
//         window.location.href = LIVE_AUTH_DOMAIN + `/home?redirectUrl=${COMPLIANCE_REDIRECT_URL}`
//       }
//     }
//   }, [])

//   // Only render children if the user is authenticated
//   return isAuthenticated && (isAuthorized || !restrictedPaths.some(path => window.location.pathname.startsWith(path)))
//     ? children
//     : null
// }

// export default ProtectedRoute
