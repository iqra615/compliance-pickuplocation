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
