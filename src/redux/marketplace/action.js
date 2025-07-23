import toast from 'react-hot-toast'
import {
  getAllMarketplaceReportableConversionList,
  downloadTransactionReport,
  getReportableConversionDetails
} from './service'
import { createAsyncThunk } from '@reduxjs/toolkit'

export const getAllMarketplaceReportableConversionListAction = createAsyncThunk(
  'Transactions/getAllMarketplaceReportableConversionList',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllMarketplaceReportableConversionList(data)
    if (res.status == 200) {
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

export const downloadTransactionReportAction = createAsyncThunk(
  'Transaction/downloadTransactionReport',
  async (id, { rejectWithValue }) => {
    const res = await downloadTransactionReport(id)
    if (res.status === 200) {
      return res.data // Blob object (PDF or CSV file)
    } else {
      toast.error(res?.data?.message || 'Something went wrong')
      return rejectWithValue(res)
    }
  }
)

export const getReportableConversionDetailsAction = createAsyncThunk(
  'Transactions/getReportableConversionDetails',
  async (id, { rejectWithValue }) => {
    const res = await getReportableConversionDetails(id)
    if (res.status === 200) {
      return res.data // Details of the reportable conversion
    } else {
      toast.error(res?.data?.message || 'Something went wrong')
      return rejectWithValue(res)
    }
  }
)
