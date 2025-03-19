import axiosInstance from '@/utils/axiosInstance'

export const getAllComplianceStatus = () => {
  return axiosInstance
    .get(`lookup/api/compliance`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllCountry = () => {
  return axiosInstance
    .get(`lookup/api/country`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllDocumentTypesByCountry = cntry => {
  return axiosInstance
    .get(`lookup/api/idTypes/${cntry}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllDocumentTypes = () => {
  return axiosInstance
    .get(`lookup/api/idTypes`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllStatesByCountry = code => {
  return axiosInstance
    .get(`lookup/api/state/${code}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getAllBusinessDocumentByCountryCode = country => {
  return axiosInstance
    .get(`lookup/api/businessDocument/${country}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
