import axiosInstance from '@/utils/axiosInstance'

export const getAllTellerSuspiciousReports = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()

  return axiosInstance
    .get(`teller/api/suspiciousReport/findAll?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}

export const getFullTellerDetail = id => {
  return axiosInstance
    .get(`teller/api/minimum/${id}`)
    .then(res => res)
    .catch(err => err?.response)
}

export const getBasicTellerDetail = id => {
  return axiosInstance
    .get(`teller/api/basicDetail/${id}`)
    .then(res => res)
    .catch(err => err?.response)
}

export const getSuspiciousReportById = id => {
  return axiosInstance
    .get(`teller/api/suspiciousReport/${id}`)
    .then(res => res)
    .catch(err => err?.response)
}
