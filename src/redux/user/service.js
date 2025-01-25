import authAxiosInstance from '@/utils/authAxiosInstance'

export const loginApi = payload => {
  return authAxiosInstance
    .post(`validator/api/login`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}
