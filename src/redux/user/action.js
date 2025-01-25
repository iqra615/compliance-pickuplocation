import { createAsyncThunk } from '@reduxjs/toolkit'
import { loginApi } from './service'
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
