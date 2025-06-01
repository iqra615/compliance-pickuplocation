import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  createCustomerResourceNote,
  customerCompliaceDecision,
  deleteCustomerResourceNote,
  findAmlDocumentByAmlId,
  findAmlsById,
  finddetailDocumentById,
  getAllCustomer,
  getAMLDocumentId,
  getCustomerAttachments,
  getCustomerResourceNoteById,
  getfullCustomerById,
  getMinimalCustomById,
  updateOtherDocumentByCustomerId
} from './service'
import toast from 'react-hot-toast'
import { STATUSCODE } from '@/utils/status-codes'

export const getAllCustomerAction = createAsyncThunk(
  'Customer/AllCustomerBySearch',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllCustomer(data)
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

export const customerCompliaceDecisionAction = createAsyncThunk(
  'Customer/customerCompliaceDecision',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await customerCompliaceDecision(payload)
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

export const getFullCustomerByIdAction = createAsyncThunk(
  'Customer/fullCustomerById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getfullCustomerById(id)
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

export const updateOtherDocumentByCustomerIdAction = createAsyncThunk(
  'Customer/updateOtherDocumentByCustomerId',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await updateOtherDocumentByCustomerId(data)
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

export const getMinimalCustomByIdAction = createAsyncThunk(
  'Customer/getMinimalCustomById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getMinimalCustomById(id)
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

export const getAMLDocumentByIdAction = createAsyncThunk(
  'Customer/getAMLDocumentId',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getAMLDocumentId(id)
    if (res.status === STATUSCODE.SUCCESS) {
      console.log(res, '===response===')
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

export const getCustomerAttachmentsAction = createAsyncThunk(
  'Customer/getCustomerAttachments',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getCustomerAttachments(id)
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

export const createCustomerResourceNoteAction = createAsyncThunk(
  'Customer/createCustomerResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await createCustomerResourceNote(payload)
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

export const getCustomerResourceNoteByIdAction = createAsyncThunk(
  'Customer/getCustomerResourceNoteById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getCustomerResourceNoteById(id)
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

export const deleteCustomerResourceNoteAction = createAsyncThunk(
  'Customer/deleteCustomerResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await deleteCustomerResourceNote(payload)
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

export const findAmlsByIdAction = createAsyncThunk(
  'Customer/findAmlsById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await findAmlsById(id)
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

export const findAmlDocumentByAmlIdAction = createAsyncThunk(
  'Customer/findAmlDocumentByAmlId',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await findAmlDocumentByAmlId(id)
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

export const finddetailDocumentByIdAction = createAsyncThunk(
  'Customer/finddetailDocumentById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await finddetailDocumentById(id)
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
