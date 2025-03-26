import { STATUSCODE } from '@/utils/status-codes'
import {
  addBusinessDocumnentByBusinessId,
  businessCompliaceDecision,
  createBusinessResourceNote,
  deleteBusinessResourceNote,
  findAllBusinessAttachmentByBusinessId,
  findFullBusinessDetailByBusinessId,
  getAllBusiness,
  getBusinessDocuments,
  getBusinessResourceNoteById,
  updateOtherDocumentofBusinessDirectors
} from './service'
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

export const findFullBusinessDetailByBusinessIdAction = createAsyncThunk(
  'Buseinss/findFullBusinessDetailByBusinessId',
  async (businessId, { dispatch, getState, rejectWithValue }) => {
    const res = await findFullBusinessDetailByBusinessId(businessId)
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

export const getBusinessDocumentsAction = createAsyncThunk(
  'Buseinss/getBusinessDocuments',
  async (businessId, { dispatch, getState, rejectWithValue }) => {
    const res = await getBusinessDocuments(businessId)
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

export const updateOtherDocumentofBusinessDirectorsAction = createAsyncThunk(
  'Customer/updateOtherDocumentofBusinessDirectorsAction',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await updateOtherDocumentofBusinessDirectors(data)
    if (res.status === 200) {
      toast.success('Documents Updated Successful!')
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

export const createBusinessResourceNoteAction = createAsyncThunk(
  'Business/createBusinessResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await createBusinessResourceNote(payload)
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

export const getBusinessResourceNoteByIdAction = createAsyncThunk(
  'Business/getBusinessResourceNoteById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getBusinessResourceNoteById(id)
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

export const deleteBusinessResourceNoteAction = createAsyncThunk(
  'Business/deleteBusinessResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await deleteBusinessResourceNote(payload)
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

export const addBusinessDocumnentByBusinessIdAction = createAsyncThunk(
  'BuseinssAccounts/addBusinessDocumnentByBusinessId',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await addBusinessDocumnentByBusinessId(payload)
    if (res.status === 200) {
      toast.success('Business document added successfully.')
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

export const findAllBusinessAttachmentByBusinessIdAction = createAsyncThunk(
  'BuseinssAccounts/findAllBusinessAttachmentByBusinessId',
  async (businessId, { dispatch, getState, rejectWithValue }) => {
    const res = await findAllBusinessAttachmentByBusinessId(businessId)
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
