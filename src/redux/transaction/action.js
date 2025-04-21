import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  addTransactionDocument,
  createTransactionResourceNote,
  deleteTransactionResourceNote,
  findAllReportable,
  getAllAttachments,
  getAllReportableConversionTransaction,
  getAllReportableReceiveMoneyTransaction,
  getAllReportableSendMoneyTransaction,
  getAllReportableTransaction,
  getAllTransaction,
  getAllTransactionByRequester,
  getAllTransactionsDocumentTypes,
  getAllTransactionStatus,
  getAllTransactionTypes,
  getConversionById,
  getReceiveMoneyTransacton,
  getReportById,
  getSendMoneyTransacton,
  getTopUpPayment,
  getTransactionResourceNoteById,
  getWithdrawlPayment,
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

export const findAllReportableAction = createAsyncThunk(
  'Transactions/findAllReportable',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await findAllReportable(data)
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

export const getAllTransactionByRequesterAction = createAsyncThunk(
  'Transactions/getAllTransactionByRequester',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllTransactionByRequester(data)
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

export const getReportByIdAction = createAsyncThunk(
  'Transactions/getReportById',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getReportById(data)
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

export const getAllTransactionsAttachmentsAction = createAsyncThunk(
  'Transactions/getAllAttachments',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllAttachments(data)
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

export const addTransactionDocumentAction = createAsyncThunk(
  'Transactions/addTransactionDocument',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await addTransactionDocument(data)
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

export const getAllTransactionsDocumentTypesAction = createAsyncThunk(
  'Type/getAllTransactionsDocumentTypes',
  async (_, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllTransactionsDocumentTypes()
    console.log(res, '==response===')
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

export const getReceiveMoneyTransactonAction = createAsyncThunk(
  'Transactions/getReceiveMoneyTransacton',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getReceiveMoneyTransacton(data)
    console.log(res, '==response===')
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

export const getSendMoneyTransactonAction = createAsyncThunk(
  'Transactions/getSendMoneyTransacton',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getSendMoneyTransacton(id)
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

export const getWithdrawlPaymentAction = createAsyncThunk(
  'Transactions/getWithdrawlPayment',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getWithdrawlPayment(data)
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

export const getConversionByIdAction = createAsyncThunk(
  'Transactions/getConversionById',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getConversionById(data)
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

export const getTopUpPaymentAction = createAsyncThunk(
  'Transactions/getTopUpPayment',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getTopUpPayment(data)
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

export const createTransactionResourceNoteAction = createAsyncThunk(
  'Transactions/createTransactionResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await createTransactionResourceNote(payload)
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

export const getTransactionResourceNoteByIdAction = createAsyncThunk(
  'Transactions/getTransactionResourceNoteById',
  async (id, { dispatch, getState, rejectWithValue }) => {
    const res = await getTransactionResourceNoteById(id)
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

export const deleteTransactionResourceNoteAction = createAsyncThunk(
  'Transactions/deleteTransactionResourceNote',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await deleteTransactionResourceNote(payload)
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

export const getAllReportableTransactionAction = createAsyncThunk(
  'Transactions/getAllReportableTransaction',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllReportableTransaction(payload)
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

export const getAllReportableSendMoneyTransactionAction = createAsyncThunk(
  'Transactions/getAllReportableSendMoneyTransaction',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllReportableSendMoneyTransaction(payload)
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

export const getAllReportableReceiveMoneyTransactionAction = createAsyncThunk(
  'Transactions/getAllReportableReceiveMoneyTransaction',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllReportableReceiveMoneyTransaction(payload)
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

export const getAllReportableConversionTransactionAction = createAsyncThunk(
  'Transactions/getAllReportableConversionTransaction',
  async (payload, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllReportableConversionTransaction(payload)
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
