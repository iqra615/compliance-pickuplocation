import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  getAllBusinessDocumentByCountryCode,
  getAllComplianceStatus,
  getAllCountry,
  getAllDocumentTypes,
  getAllDocumentTypesByCountry,
  getAllStatesByCountry
} from './service'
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

export const getAllDocumentTypesByCountryAction = createAsyncThunk(
  'Lookup/AllDocumentTypeByCountry',
  async (country, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllDocumentTypesByCountry(country)
    if (res.status === STATUSCODE.SUCCESS) {
      return res.data
    } else {
      toast.error(res?.data?.message || 'Something went wrong')
      return rejectWithValue(res)
    }
  }
)

export const getAllDocumentTypesAction = createAsyncThunk(
  'Lookup/AllDocumentType',
  async (_, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllDocumentTypes()
    if (res.status === STATUSCODE.SUCCESS) {
      return res.data
    } else {
      toast.error(res?.data?.message || 'Something went wrong')
      return rejectWithValue(res)
    }
  }
)

export const getAllStatesByCountryAction = createAsyncThunk(
  'Lookups/getAllStatesByCountry',
  async (code, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllStatesByCountry(code)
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

export const getAllBusinessDocumentByCountryCodeAction = createAsyncThunk(
  'Lookups/getAllBusinessDocumentByCountryCode',
  async (country, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllBusinessDocumentByCountryCode(country)
    console.log(res, '===response===')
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
