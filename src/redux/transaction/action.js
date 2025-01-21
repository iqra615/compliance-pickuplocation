import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  getAllTransaction,
  getAllTransactionStatus,
  getAllTransactionTypes,
  transactionCompliaceDecision
} from './service'
import toast from 'react-hot-toast'
import { STATUSCODE } from '@/utils/status-codes'

export const getAllTransactionAction = createAsyncThunk(
  'Transactions/getAllTransaction',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllTransaction(data)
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

export const getAllTransactionTypesAction = createAsyncThunk(
  'Transactions/getAllTransactionTypes',
  async (_, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllTransactionTypes()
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

export const getAllTransactionStatusAction = createAsyncThunk(
  'Transactions/getAllTransactionStatus',
  async (_, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllTransactionStatus()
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

export const transactionCompliaceDecisionAction = createAsyncThunk(
  'Transactions/transactionCompliaceDecision',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await transactionCompliaceDecision(payload)
    if (res.status == 200) {
      toast.success('Compliance Decision Updated!')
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
