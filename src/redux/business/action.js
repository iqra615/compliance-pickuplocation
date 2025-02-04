import { STATUSCODE } from '@/utils/status-codes'
import { businessCompliaceDecision, getAllBusiness } from './service'
import toast from 'react-hot-toast'
import { createAsyncThunk } from '@reduxjs/toolkit'

export const getAllBusinessAction = createAsyncThunk(
  'Business/getAllBusiness',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllBusiness(data)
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

export const businessCompliaceDecisionAction = createAsyncThunk(
  'Business/customerCompliaceDecision',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await businessCompliaceDecision(payload)
    if (res.status == 200) {
      toast.success('Compliance Status Updated!')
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

export const findMinimalBusinessDetailByBusinessIdAction = createAsyncThunk(
  'BuseinssAccounts/findMinimalBusinessDetailByBusinessId',
  async (businessId, { dispatch, getState, rejectWithValue }) => {
    const res = await findMinimalBusinessDetailByBusinessId(businessId)
    if (res.status === 200) {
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
