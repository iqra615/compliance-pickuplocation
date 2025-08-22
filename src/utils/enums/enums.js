export const AllTransactionTypes = {
  REQUESTER: 1,
  CREATOR: 2
}

export const Modules = {
  TRANSACTION: 1,
  CUSTOMER: 2,
  BENEFICIARY: 3,
  BUSINESS: 4,
  DIRECTOR: 5
}

export const BeneficiaryTypeEnum = {
  COMPANY: 'Company',
  PERSONAL: 'Personal'
}
export const TransactionTypeEnum = {
  SEND_CASH_PICKUP: 'SEND_CASH_PICKUP',
  SEND_BANK_TRANSFER: 'SEND_BANK_TRANSFER',
  SEND_MOBILE_PICKUP: 'SEND_MOBILE_PICKUP',
  RECEIVE_CASH: 'RECEIVE_CASH',
  CONVERSION: 'CONVERSION',
  WITHDRAW_PAYMENT: 'WITHDRAW_PAYMENT',
  TOP_UP_PAYMENT: 'TOP_UP_PAYMENT',
  SEND_MONEY: 'SEND_MONEY'

}

export const BeneficiaryType = {
  CASH_PAYOUT: 'CASH_PAYOUT',
  BANK_PAYOUT: 'BANK_PAYOUT'
}

export const ComplianceStatusEnum = {
  Pending: 'Pending',
  Rejected: 'Rejected',
  OnHold: 'OnHold',
  Approved: 'Approved',
  Reviewing: 'Reviewing'
}

export const FeatureEnums = {
  CUSTOMER: 1,
  BUSINESS: 2,
  ADDFUNDSTOWALLET: 3,
  WITHDRAWFUNDSFROMWALLET: 4,
  EMPLOYEE: 5,
  BENEFICIARY: 6,
  EXPRESSCONVERSION: 7,
  CONVERTMONEY: 8,
  SENDMONEY: 9,
  TRANSACTIONS: 10,
  PICKUP_LOCATION: 11,
}
