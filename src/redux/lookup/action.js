import { createAsyncThunk } from '@reduxjs/toolkit'
import { getAllComplianceStatus, getAllCountry } from './service'
import toast from 'react-hot-toast'
import { STATUSCODE } from '@/utils/status-codes'

export const getAllComplianceStatusAction = createAsyncThunk(
  'Lookup/getAllComplianceStatus',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllComplianceStatus(data)
    if (res.status == STATUSCODE.SUCCESS) {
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

export const getAllCountryAction = createAsyncThunk(
  'Lookup/getAllCountryAction',
  async (_, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllCountry()
    if (res.status == STATUSCODE.SUCCESS) {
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
