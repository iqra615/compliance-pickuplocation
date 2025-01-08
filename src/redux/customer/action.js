import { createAsyncThunk } from '@reduxjs/toolkit'
import { getAllCustomer } from './service'
import toast from 'react-hot-toast'
import { STATUSCODE } from '@/utils/status-codes'

export const getAllCustomerAction = createAsyncThunk(
  'Customer/AllCustomerBySearch',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllCustomer(data)
    if (res.status === STATUSCODE.SUCCESS) {
      return res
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
