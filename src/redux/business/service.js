import axiosInstance from '@/utils/axiosInstance'

export const getAllBusiness = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()

  return axiosInstance
    .get(`customer/api/business/findAll?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const businessCompliaceDecision = payload => {
  return axiosInstance
    .patch(`customer/api/business/complianceDecision`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const findMinimalBusinessDetailByBusinessId = businessId => {
  return axiosInstance
    .get(`customer/api/business/${businessId}/minimal`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
