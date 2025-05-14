import { createAsyncThunk } from '@reduxjs/toolkit'
import { loginApi, updatePassword } from './service'
import { STATUSCODE } from '@/utils/status-codes'
import toast from 'react-hot-toast'

export const loginAction = createAsyncThunk('Auth/login', async (payload, { dispatch, getState, rejectWithValue }) => {
  const res = await loginApi(payload)
  if (res.status === STATUSCODE.SUCCESS) {
    if (res?.data?.allowedCompliance) {
      toast.success('Login Successful!')
      return { status: res.status, data: res.data }
    } else {
      toast.error('Unauthorized')
      return rejectWithValue('Unauthorized')
    }
  } else {
    toast.error(res?.data?.message || 'Something went wrong')
    return rejectWithValue(res)
  }
})

export const updatePasswordAction = createAsyncThunk(
  'Customer/updatePassword',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await updatePassword(payload)
    if (res.status === 200) {
      toast.success('Password Updated Successfully')
      return { data: res.data, status: res.status }
    } else {
      if (res && res.data && res.data?.message) {
        toast.error(res.data.message)
        return rejectWithValue({ ...res.data.message })
      } else {
        toast.error('Something Went Wrong!')
        return rejectWithValue('Something Went Wrong!')
      }
    }
  }
)
