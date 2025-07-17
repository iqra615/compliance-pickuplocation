import axiosInstance from '@/utils/axiosInstance'

export const getAllMarketplaceReportableConversionList = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()
  return axiosInstance
    .get(`/marketplace/api/offer/transaction/backOffice/reportableConversionList?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
