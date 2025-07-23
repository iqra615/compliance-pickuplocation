import axiosInstance from '@/utils/axiosInstance'

export const getAllMarketplaceReportableConversionList = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`/marketplace/api/offer/transaction/compliance/reportableConversionList?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const downloadTransactionReport = params => {
  const { id } = params
  return axiosInstance
    .get(`marketplace/api/reports/offerTransaction/audit/pdf/${id}`, {
      responseType: 'blob'
    })
    .then(res => res)
    .catch(err => ({
      status: err?.response?.status || 'NETWORK_ERROR',
      data: err?.response?.data || { message: 'Network error or no response' }
    }))
}

export const getReportableConversionDetails = id => {
  return axiosInstance
    .get(`/marketplace/api/offer/transaction/compliance/reportableConversionDetails/${id}`)
    .then(res => res)
    .catch(err => ({
      status: err?.response?.status || 'NETWORK_ERROR',
      data: err?.response?.data || { message: 'Network error or no response' }
    }))
}
