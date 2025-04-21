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

export const findAllReportable = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/findAllReportable?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllTransactionByRequester = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/findAllByRequester?${queryParams}`)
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

export const getReportById = id => {
  return axiosInstance
    .get(`transaction/api/report/${id}/pdf`, { responseType: 'blob' })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getReportSms = id => {
  return axiosInstance
    .get(`transaction/api/report/${id}/sms`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllAttachments = id => {
  return axiosInstance
    .get(`transaction/api/transaction/fetchAllAttachment/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const addTransactionDocument = ({ id, payload }) => {
  return axiosInstance
    .put(`transaction/api/transaction/addDocument/${id}`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllTransactionsDocumentTypes = () => {
  return axiosInstance
    .get(`lookup/api/transactionIdTypes`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getReceiveMoneyTransacton = id => {
  return axiosInstance
    .get(`transaction/api/receiveMoney/findById/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getSendMoneyTransacton = id => {
  return axiosInstance
    .get(`transaction/api/sendMoney/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getTopUpPayment = id => {
  return axiosInstance
    .get(`transaction/api/topUpPayment/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getConversionById = id => {
  return axiosInstance
    .get(`transaction/api/conversion/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getWithdrawlPayment = id => {
  return axiosInstance
    .get(`transaction/api/withdrawPayment/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const createTransactionResourceNote = payload => {
  return axiosInstance
    .post(`transaction/api/notes`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getTransactionResourceNoteById = id => {
  return axiosInstance
    .get(`transaction/api/notes/findByTransactionId/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const deleteTransactionResourceNote = payload => {
  return axiosInstance
    .delete(`transaction/api/notes`, { data: payload })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllReportableTransaction = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/reportable/listAll?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
export const getAllReportableSendMoneyTransaction = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/reportable/listSendMoney?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllReportableReceiveMoneyTransaction = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/reportable/listReceiveMoney?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllReportableConversionTransaction = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`transaction/api/transaction/reportable/listConversion?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
