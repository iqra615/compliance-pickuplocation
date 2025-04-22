import axiosInstance from '@/utils/axiosInstance'

export const getAllBeneficiaries = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()

  return axiosInstance
    .get(`customer/api/beneficiary/findAll?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const beneficiaryCompliaceDecision = payload => {
  return axiosInstance
    .patch(`customer/api/beneficiary/complianceDecision`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getFullBeneficiaryDetailById = id => {
  return axiosInstance
    .get(`customer/api/beneficiary/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const addDocumentByBeneficiaryId = ({ id, payload }) => {
  return axiosInstance
    .put(`customer/api/beneficiary/${id}/document`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getBankPayoutByBeneficiaryId = id => {
  return axiosInstance
    .get(`customer/api/beneficiary/${id}/bankPayout`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getCashPayoutByBeneficiaryId = id => {
  return axiosInstance
    .get(`customer/api/beneficiary/${id}/cashPayout`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllBeneficiaryAttachments = id => {
  return axiosInstance
    .get(`customer/api/beneficiary/fetchAllAttachment/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const createBeneficiaryResourceNote = payload => {
  return axiosInstance
    .post(`customer/api/beneficiary/createNote`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getBeneficiaryResourceNoteById = id => {
  return axiosInstance
    .get(`customer/api/beneficiary/findNotesById/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const deleteBeneficiaryResourceNote = payload => {
  return axiosInstance
    .delete(`customer/api/beneficiary/note`, { data: payload })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getMobilePayoutByBeneficiaryId = id => {
  return axiosInstance
    .get(`customer/api/beneficiary/${id}/mobilePayout`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
