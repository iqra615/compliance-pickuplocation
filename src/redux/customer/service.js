import axiosInstance from '@/utils/axiosInstance'

export const getAllCustomer = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()

  return axiosInstance
    .get(`customer/api/findAll?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const customerCompliaceDecision = payload => {
  return axiosInstance
    .patch(`customer/api/complianceDecision`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getfullCustomerById = id => {
  return axiosInstance
    .get(`customer/api/${id}/full`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const updateOtherDocumentByCustomerId = ({ id, payload }) => {
  return axiosInstance
    .put(`customer/api/${id}/otherDocument`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getMinimalCustomById = id => {
  return axiosInstance
    .get(`customer/api/${id}/minimal`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAMLDocumentId = id => {
  return axiosInstance
    .get(`customer/api/aml/${id}`, { responseType: 'blob' })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getCustomerAttachments = id => {
  return axiosInstance
    .get(`customer/api/fetchAllAttachment/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const createCustomerResourceNote = payload => {
  return axiosInstance
    .post(`customer/api/createNote`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getCustomerResourceNoteById = id => {
  return axiosInstance
    .get(`customer/api/findNotesById/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const deleteCustomerResourceNote = payload => {
  return axiosInstance
    .delete(`customer/api/note`, { data: payload })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const findAmlsById = id => {
  return axiosInstance
    .get(`customer/api/aml/findAmlById/${id}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const findAmlDocumentByAmlId = id => {
  return axiosInstance
    .get(`customer/api/aml/${id}`, { responseType: 'blob' })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const finddetailDocumentById = id => {
  return axiosInstance
    .get(`customer/api/${id}/detailDocument`, { responseType: 'blob' })
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
