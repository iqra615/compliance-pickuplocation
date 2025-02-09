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

// GET REQUESTS : START
export const findFullBusinessDetailByBusinessId = businessId => {
  return axiosInstance
    .get(`customer/api/business/${businessId}/details`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getBusinessDocuments = id => {
  return axiosInstance
    .get(`customer/api/business/fetchAllAttachment/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const updateOtherDocumentofBusinessDirectors = ({ id, payload }) => {
  return axiosInstance
    .patch(`customer/api/business/director/${id}/document`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
