import toast from 'react-hot-toast'
import { getAllMarketplaceReportableConversionList } from './service'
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
