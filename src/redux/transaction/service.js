import axiosInstance from '@/utils/axiosInstance'

export const getAllTransaction = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/findAll?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllTransactionTypes = () => {
  return axiosInstance
    .get(`transaction/api/transaction/fetchAllTransactionTypes`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllTransactionStatus = () => {
  return axiosInstance
    .get(`transaction/api/transaction/fetchAllTransactionStatus`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const transactionCompliaceDecision = payload => {
  return axiosInstance
    .post(`transaction/api/transaction/complianceDecision`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
