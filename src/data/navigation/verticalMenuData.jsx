import { featurePermissionEnum } from '@/utils/permisionEnums'

export const VerticalMenuRoutes = {
  LOGIN: {
    ROOT: '/login'
  },
  DASHBOARD: {
    HOME: '/home'
  },
  CUSTOMER: {
    ROOT: '/customers'
  },
  BUSINESS: {
    ROOT: '/business'
  },
  BENEFICIARY: {
    ROOT: '/beneficiary'
  },
  PICKUP_LOCATION: {
    ROOT: '/pickuplocation'
  },
  TRANSACTION_STATUS: {
    ALL: '/transactions/all',
    SENDMONEY: '/transactions/sendmoneytransaction',
    RECEIVE_MONEY: '/transactions/receivemoneytransaction',
    CONVERSION: '/transactions/conversion-transaction',
    TOPUP: '/transactions/topup-transaction',
    WITHDRAW: '/transactions/withdrawl-transaction',
    REPORTABLE: '/transactions/reportable'
  },
  REPORTABLE_TRANSACTION: {
    ALL: '/reportable-transactions/all',
    SENDMONEY: '/reportable-transactions/sendmoneytransaction',
    RECEIVE_MONEY: '/reportable-transactions/receivemoneytransaction',
    CONVERSION: '/reportable-transactions/conversion-transaction',
    MARKETPALCE: {
      REPORTABLE: {
        CONVERSION: '/reportable-transactions/marketplace/conversion-transaction'
      }
    }
  },
  MARKETPALCE: {
    REPORTABLE: {
      CONVERSION: '/marketplace/reportable/conversion-transaction'
    }
  },
  SUSPICIOUS_REPORT: {
    ROOT: '/teller-suspicious-reports'
  },
  OTHERS: {
    NOT_FOUND: '/not-found',
    GET_SUPPORT: '/get-support',
    UNAUTH: '/unauthorized'
  }
}

// Dashboard Routes
const dasbhoardRoutes = [VerticalMenuRoutes.DASHBOARD.HOME]

// Customer Routes
const customerRoutes = [VerticalMenuRoutes.CUSTOMER.ROOT]

// Business Routes
const businessRoutes = [VerticalMenuRoutes.BUSINESS.ROOT]

// Beneficiary Routes
const beneficiaryRoutes = [VerticalMenuRoutes.BENEFICIARY.ROOT]

// Pickup Location Routes
const pickupLocationRoutes = [VerticalMenuRoutes.PICKUP_LOCATION.ROOT]

// Transaction Status Routes
const transactionStatusRoutes = [
  VerticalMenuRoutes.TRANSACTION_STATUS.ALL,
  VerticalMenuRoutes.TRANSACTION_STATUS.SENDMONEY,
  VerticalMenuRoutes.TRANSACTION_STATUS.RECEIVE_MONEY,
  VerticalMenuRoutes.TRANSACTION_STATUS.CONVERSION,
  VerticalMenuRoutes.TRANSACTION_STATUS.TOPUP,
  VerticalMenuRoutes.TRANSACTION_STATUS.WITHDRAW,
  VerticalMenuRoutes.TRANSACTION_STATUS.REPORTABLE
]

const reportableTransactionRoutes = [
  VerticalMenuRoutes.REPORTABLE_TRANSACTION.ALL,
  VerticalMenuRoutes.REPORTABLE_TRANSACTION.SENDMONEY,
  VerticalMenuRoutes.REPORTABLE_TRANSACTION.RECEIVE_MONEY,
  VerticalMenuRoutes.REPORTABLE_TRANSACTION.CONVERSION,
  VerticalMenuRoutes.REPORTABLE_TRANSACTION.MARKETPALCE.REPORTABLE.CONVERSION
]

const marketplaceReportableTransaction = [VerticalMenuRoutes.MARKETPALCE.REPORTABLE.CONVERSION]

const suspiciousReportRoutes = [VerticalMenuRoutes.SUSPICIOUS_REPORT.ROOT]

export const categoryControlledRoutes = {
  [featurePermissionEnum.CUSTOMER]: customerRoutes,
  [featurePermissionEnum.BUSINESS]: businessRoutes,
  [featurePermissionEnum.BENEFICIARY]: beneficiaryRoutes,
  [featurePermissionEnum.PICKUP_LOCATION]: pickupLocationRoutes,
  [featurePermissionEnum.TRANSACTION_STATUS]: [
    ...transactionStatusRoutes,
    ...reportableTransactionRoutes
  ],
  [featurePermissionEnum.SUSPICIOUS_REPORT]: suspiciousReportRoutes
}

export const publicRoutes = [
  VerticalMenuRoutes.DASHBOARD.HOME,
  ...marketplaceReportableTransaction
]
