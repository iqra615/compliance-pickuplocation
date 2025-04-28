import { createAsyncThunk } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import {
  getAllTellerSuspiciousReports,
  getBasicTellerDetail,
  getFullTellerDetail,
  getSuspiciousReportById
} from './service'

export const getAllTellerSuspiciousReportsAction = createAsyncThunk(
  'Teller/getAllTellerSuspiciousReports',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllTellerSuspiciousReports(data)
    if (res.status === 200) {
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

export const getFullTellerDetailAction = createAsyncThunk(
  'Teller/getFullTellerDetail',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getFullTellerDetail(id)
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

export const getSuspiciousReportByIdAction = createAsyncThunk(
  'Teller/getSuspiciousReportById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getSuspiciousReportById(id)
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

export const getBasicTellerDetailAction = createAsyncThunk(
  'Teller/getBasicTellerDetail',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getBasicTellerDetail(id)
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
