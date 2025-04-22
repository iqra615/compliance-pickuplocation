import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  addDocumentByBeneficiaryId,
  beneficiaryCompliaceDecision,
  createBeneficiaryResourceNote,
  deleteBeneficiaryResourceNote,
  getAllBeneficiaries,
  getAllBeneficiaryAttachments,
  getBankPayoutByBeneficiaryId,
  getBeneficiaryResourceNoteById,
  getCashPayoutByBeneficiaryId,
  getFullBeneficiaryDetailById,
  getMobilePayoutByBeneficiaryId
} from './service'
import toast from 'react-hot-toast'
import { STATUSCODE } from '@/utils/status-codes'

export const getAllBeneficiariesAction = createAsyncThunk(
  'Beneficiaries/getAllBeneficiaries',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllBeneficiaries(data)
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

export const getCashPayoutByBeneficiaryIdAction = createAsyncThunk(
  'Beneficiary/getCashPayoutByBeneficiaryId',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getCashPayoutByBeneficiaryId(id)
    if (res.status === STATUSCODE.SUCCESS) {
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

export const getBankPayoutByBeneficiaryIdAction = createAsyncThunk(
  'Beneficiary/getBankPayoutByBeneficiaryId',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getBankPayoutByBeneficiaryId(id)
    if (res.status === STATUSCODE.SUCCESS) {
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

export const getAllBeneficiaryAttachmentsAction = createAsyncThunk(
  'Beneficiary/getAllBeneficiaryAttachments',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllBeneficiaryAttachments(data)
    if (res.status === 200) {
      return { data: res.data, status: res.status }
    } else {
      if (res && res.data && res.data?.message) {
        toast.error(res.data.message)
        return rejectWithValue({ ...res.data.message })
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
  }
)

export const createBeneficiaryResourceNoteAction = createAsyncThunk(
  'Beneficiary/createBeneficiaryResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await createBeneficiaryResourceNote(payload)
    if (res.status === 201) {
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

export const getBeneficiaryResourceNoteByIdAction = createAsyncThunk(
  'Beneficiary/getBeneficiaryResourceNoteById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getBeneficiaryResourceNoteById(id)
    if (res.status === STATUSCODE.SUCCESS) {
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

export const deleteBeneficiaryResourceNoteAction = createAsyncThunk(
  'Beneficiary/deleteBeneficiaryResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await deleteBeneficiaryResourceNote(payload)
    if (res.status === STATUSCODE.SUCCESS) {
      toast.success('Note Deleted Successfully!')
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

export const getMobilePayoutByBeneficiaryIdAction = createAsyncThunk(
  'Beneficiary/getMobilePayoutByBeneficiaryId',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getMobilePayoutByBeneficiaryId(id)
    if (res.status === STATUSCODE.SUCCESS) {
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
