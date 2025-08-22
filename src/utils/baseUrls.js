export const CURRENT_ENVIRONMENT = 'LOCAL' // Change this as needed: 'PROD', 'DEV', or 'LOCAL'

export const getGetBackendServerLink = () => {
  if (CURRENT_ENVIRONMENT == 'PROD') {
    return 'https://gwprod06.orbitmoney.com/'
  } else {
    return 'https://dev04.orbitmoney.com/'
  }
}

export const getCurrentDomain = () => {
  if (CURRENT_ENVIRONMENT == 'PROD') {
    return 'compliance.orbitmoney.com'
  } else if (CURRENT_ENVIRONMENT == 'DEV') {
    return 'compliance04.orbitmoney.com'
  } else {
    return 'compliance04.orbitmoney.local'
  }
}

// export const CURRENT_ENVIRONMENT = 'DEV'

// export const LOCAL_DEV_ENVIRONMENT = 'LOCAL_DEV'
// export const DEV_DEV_ENVIRONMENT = 'DEV'

// export const BACKEND_SERVICE = 'https://dev04.orbitmoney.com/'
// // export const BACKEND_SERVICE = 'https://gwprod06.orbitmoney.com/'

// export const LIVE_AUTH_DOMAIN = 'https://login04.orbitmoney.com'
// export const LIVE_ACCOUNT_DOMAIN = 'https://account04.orbitmoney.com'
// export const LIVE_TELLER_DOMAIN = 'https://teller04.orbitmoney.com'
// export const LIVE_COMPLIANCE_DOMAIN = 'https://compliance04.orbitmoney.com'

// export const LIVE_MARKETPLACE_DOMAIN = 'https://market04.orbitmoney.com'
// export const LIVE_DOMAIN = 'compliance04.orbitmoney.com'
// // export const LIVE_DOMAIN = 'compliance.orbitmoney.com'

// export const LOCAL_COMPLIANCE_DOMAIN = 'http://compliance04.orbitmoney.local:3005'
// export const LOCAL_AUTH_DOMAIN = 'http://login04.orbitmoney.local:3001'
// export const LOCAL_ACCOUNT_DOMAIN = 'http://account04.orbitmoney.local:3002'
// export const LOCAL_TELLER_DOMAIN = 'http://teller04.orbitmoney.local:3003'
// export const LOCAL_MARKETPLACE_DOMAIN = 'http://market04.orbitmoney.local:3004'
// export const LOCAL_DOMAIN = 'compliance04.orbitmoney.local'

// export const AUTH_REDIRECT_URL = 'auth'
// export const ACCOUNT_REDIRECT_URL = 'account'
// export const TELLER_REDIRECT_URL = 'teller'
// export const MARKETPLACE_REDIRECT_URL = 'marketplace'
// export const COMPLIANCE_REDIRECT_URL = 'compliance'
