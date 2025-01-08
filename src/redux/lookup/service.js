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
