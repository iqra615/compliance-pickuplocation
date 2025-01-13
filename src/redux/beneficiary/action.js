import { createAsyncThunk } from '@reduxjs/toolkit'
import { beneficiaryCompliaceDecision, getAllBeneficiaries, getFullBeneficiaryDetailById } from './service'
import toast from 'react-hot-toast'
import { STATUSCODE } from '@/utils/status-codes'

export const getAllBeneficiariesAction = createAsyncThunk(
  'Beneficiaries/getAllBeneficiaries',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllBeneficiaries(data)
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

export const beneficiaryCompliaceDecisionAction = createAsyncThunk(
  'Beneficiary/beneficiaryCompliaceDecision',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await beneficiaryCompliaceDecision(payload)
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

export const getFullBeneficiaryDetailByIdAction = createAsyncThunk(
  'Beneficiary/getFullBeneficiaryDetailById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getFullBeneficiaryDetailById(id)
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

export const addDocumentByBeneficiaryIdAction = createAsyncThunk(
  'Beneficiary/addDocumentByBeneficiaryId',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await addDocumentByBeneficiaryId(payload)

    if (res.status === 200) {
      toast.success('Documents Upload Successfully!')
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
