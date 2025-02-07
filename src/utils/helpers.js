import Cookies from 'js-cookie'
import { getCurrentDomain } from './baseUrls'
// import {
//   COMPLIANCE_REDIRECT_URL,
//   CURRENT_ENVIRONMENT,
//   LIVE_AUTH_DOMAIN,
//   LIVE_DOMAIN,
//   LOCAL_AUTH_DOMAIN,
//   LOCAL_DEV_ENVIRONMENT,
//   LOCAL_DOMAIN
// } from './baseUrls'

// export const logout = () => {
//   localStorage.clear()
//   const allCookies = Cookies.get()
//   const base_url = CURRENT_ENVIRONMENT

//   // Remove cookies across all domains and paths
//   Object.keys(allCookies).forEach(cookie => {
//     Cookies.remove(cookie, {
//       path: '/',
//       domain: CURRENT_ENVIRONMENT == LOCAL_DEV_ENVIRONMENT ? LOCAL_DOMAIN : LIVE_DOMAIN
//     })
//   })

//   if (base_url == LOCAL_DEV_ENVIRONMENT) {
//     window.location.href = LOCAL_AUTH_DOMAIN + `/home?redirectUrl=${COMPLIANCE_REDIRECT_URL}`
//   } else {
//     window.location.href = LIVE_AUTH_DOMAIN + `/home?redirectUrl=${COMPLIANCE_REDIRECT_URL}`
//   }
// }

export const logoutV1 = () => {
  // Clear all local storage items
  localStorage.clear()
  const allCookies = Cookies.get()
  Object.keys(allCookies).forEach(cookie => {
    Cookies.remove(cookie, {
      path: '/',
      domain: getCurrentDomain()
    })
  })

  window.location.href = '/login'
}

export const getStatusColor = status => {
  switch (status) {
    case 'OnHold':
      return 'red'
    case 'Available':
      return 'yellow'
    case 'Completed':
      return 'green'
    case 'Cancelled':
      return 'red'
    case 'Refunded':
      return 'red'
    default:
      return ''
  }
}

export const getComplianceStatusColor = status => {
  switch (status) {
    case 'Pending':
      return 'red'
    case 'Rejected':
      return 'red'
    case 'OnHold':
      return 'red'
    case 'Approved':
      return 'green'
    //all lower
    case 'pending':
      return 'red'
    case 'rejected':
      return 'red'
    case 'onhold':
      return 'red'
    case 'approved':
      return 'green'
    default:
      return ''
  }
}
