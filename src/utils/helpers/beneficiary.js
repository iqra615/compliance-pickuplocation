export const BeneficiaryTransactionTypeEnum = {
  CASH_PAYOUT: 'CASH_PAYOUT',
  BANK_PAYOUT: 'BANK_PAYOUT',
  MOBILE_PAYOUT: 'MOBILE_PAYOUT'
}

export const BeneficiaryRegionalTypeEnum = {
  COMPANY: 'Company',
  PERSONAL: 'Personal'
}

export const getLabelByBeneficiaryTransactionType = type => {
  switch (type) {
    case BeneficiaryTransactionTypeEnum.BANK_PAYOUT:
      return 'Bank Payout'
    case BeneficiaryTransactionTypeEnum.CASH_PAYOUT:
      return 'Cash Payout'
    case BeneficiaryTransactionTypeEnum.MOBILE_PAYOUT:
      return 'Mobile Payout'
  }
}
