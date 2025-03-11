import React, { useEffect, useState } from 'react'
import {
  TextField,
  Button,
  Paper,
  CardHeader,
  Card,
  Divider,
  CardContent,
  Typography,
  Box,
  Avatar,
  IconButton,
  InputAdornment,
  CircularProgress
} from '@mui/material'
import { format } from 'date-fns'
import { useDispatch } from 'react-redux'
import { Modules } from '@/utils/enums/enums'
import SendIcon from '@assets/icons/svgs/send.svg'
import DeleteTrashIcon from '@assets/icons/svgs/deleteTrash.svg'
import {
  createCustomerResourceNoteAction,
  deleteCustomerResourceNoteAction,
  getCustomerResourceNoteByIdAction
} from '@/redux/customer/action'
import {
  createTransactionResourceNoteAction,
  deleteTransactionResourceNoteAction,
  getTransactionResourceNoteByIdAction
} from '@/redux/transaction/action'
import { useSelector } from 'react-redux'
import {
  createBeneficiaryResourceNoteAction,
  deleteBeneficiaryResourceNoteAction,
  getBeneficiaryResourceNoteByIdAction
} from '@/redux/beneficiary/action'

import {
  createBusinessResourceNoteAction,
  deleteBusinessResourceNoteAction,
  getBusinessResourceNoteByIdAction
} from '@/redux/business/action'
// import SendIcon from '@mui/icons-material/Send'

const NoteComponent = ({ module = '', resourceId = null }) => {
  const dispatch = useDispatch()
  const [note, setNote] = useState('')
  const [notes, setNotes] = useState([])
  const [deletingId, setDeletingId] = useState(null)
  const [isSubmiting, setIsSubmiting] = useState(false)
  const { userInfo } = useSelector(state => state.authUser)
  // Handler for note input
  const handleNoteChange = e => {
    setNote(e.target.value)
  }

  // Create a new note with date and time
  const createNote = () => {
    if (note.trim() !== '') {
      setIsSubmiting(true)

      if (module === Modules.CUSTOMER) {
        const newNote = {
          customerId: resourceId,
          note: note
        }
        dispatch(createCustomerResourceNoteAction(newNote)).then(res => {
          if (res?.payload?.status === 201) {
            getResourceNotes()
            setNote('')
          }
          setIsSubmiting(false)
        })
      } else if (module === Modules.BUSINESS) {
        const newNote = {
          businessId: resourceId,
          note: note
        }
        dispatch(createBusinessResourceNoteAction(newNote)).then(res => {
          if (res?.payload?.status === 201) {
            getResourceNotes()
            setNote('')
          }
          setIsSubmiting(false)
        })
      } else if (module === Modules.BENEFICIARY) {
        const newNote = {
          beneficiaryId: resourceId,
          note: note
        }
        dispatch(createBeneficiaryResourceNoteAction(newNote)).then(res => {
          if (res?.payload?.status === 201) {
            getResourceNotes()
            setNote('')
          }
          setIsSubmiting(false)
        })
      } else if (module == Modules.TRANSACTION) {
        const newNote = {
          transactionId: resourceId,
          note: note
        }
        dispatch(createTransactionResourceNoteAction(newNote)).then(res => {
          if (res?.payload?.status === 201) {
            getResourceNotes()
            setNote('')
          }
          setIsSubmiting(false)
        })
      }
    }
  }

  const getResourceNotes = () => {
    if (module === Modules.CUSTOMER) {
      dispatch(getCustomerResourceNoteByIdAction(resourceId)).then(res => {
        if (res?.payload?.status === 200) {
          const data = res?.payload?.data
          setNotes(data)
        }
      })
    } else if (module === Modules.BUSINESS) {
      dispatch(getBusinessResourceNoteByIdAction(resourceId)).then(res => {
        if (res?.payload?.status === 200) {
          const data = res?.payload?.data
          setNotes(data)
        }
      })
    } else if (module == Modules.BENEFICIARY) {
      dispatch(getBeneficiaryResourceNoteByIdAction(resourceId)).then(res => {
        if (res?.payload?.status === 200) {
          const data = res?.payload?.data
          setNotes(data)
        }
      })
    } else if (module == Modules.TRANSACTION) {
      dispatch(getTransactionResourceNoteByIdAction(resourceId)).then(res => {
        if (res?.payload?.status === 200) {
          const data = res?.payload?.data
          setNotes(data)
        }
      })
    }
  }

  const deleteResourceNote = noteId => {
    setDeletingId(noteId)
    if (module === Modules.CUSTOMER) {
      dispatch(deleteCustomerResourceNoteAction(noteId)).then(res => {
        if (res?.payload?.status === 200) {
          setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId))
        }
        setDeletingId(null)
      })
    } else if (module === Modules.BUSINESS) {
      dispatch(deleteBusinessResourceNoteAction(noteId)).then(res => {
        if (res?.payload?.status === 200) {
          setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId))
        }
        setDeletingId(null)
      })
    } else if (module === Modules.BENEFICIARY) {
      dispatch(deleteBeneficiaryResourceNoteAction(noteId)).then(res => {
        if (res?.payload?.status === 200) {
          setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId))
        }
        setDeletingId(null)
      })
    } else if (module == Modules.TRANSACTION) {
      dispatch(deleteTransactionResourceNoteAction(noteId)).then(res => {
        if (res?.payload?.status === 200) {
          setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId))
        }
        setDeletingId(null)
      })
    }
  }

  const getTitle = () => {
    switch (module) {
      case Modules.CUSTOMER:
        return 'Customer'
      case Modules.BENEFICIARY:
        return 'Beneficiary'
      case Modules.TRANSACTION:
        return 'Transaction'
      case Modules.BUSINESS:
        return 'Business'
    }
  }
  useEffect(() => {
    if (module && resourceId) {
      getResourceNotes()
    }
  }, [module, resourceId])

  return (
    <Card>
      <CardHeader
        sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
        title={
          <Typography variant='h6' sx={{ color: 'black' }}>
            {getTitle()} Notes/Comments
          </Typography>
        }
      />
      <Divider />
      <CardContent>
        <div className='space-y-4'>
          <div className='mb-4'>
            <TextField
              label='Write a note'
              multiline
              fullWidth
              value={note}
              onChange={handleNoteChange}
              variant='outlined'
              rows={2}
              className='shadow-sm'
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton style={{}} size='small' edge='end' className='mt-9' onClick={createNote}>
                      {isSubmiting ? <CircularProgress size={15} /> : <SendIcon width='20px' />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  createNote()
                }
              }}
            />
          </div>
          <Divider />
          {/* Render the list of notes */}
          <div
            className='space-y-2'
            style={{
              maxHeight: '500px',
              overflowY: 'scroll'
            }}
          >
            {notes?.length > 0 ? (
              notes.map((note, index) => {
                const isDelete = note.id == deletingId
                return (
                  <Paper
                    key={index}
                    className='p-2 shadow-sm space-y-1'
                    sx={{ display: 'flex', flexDirection: 'column' }}
                  >
                    <Box sx={{ display: 'flex', gap: '4px' }}>
                      <Avatar sx={{ width: 20, height: 20 }} />
                      <Typography variant='body1' sx={{ fontWeight: 'bold', marginTop: '2px', fontSize: '0.7rem' }}>
                        {note?.createdBy}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant='body1' sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}>
                        {note.note}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'end', gap: '5px' }}>
                      <Typography variant='body1' sx={{ marginLeft: '8px', fontSize: '0.7rem' }}>
                        {note.date}
                      </Typography>
                      {/* <span
                        style={{
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                        onClick={() => deleteResourceNote(note.id)}
                      >
                        {isDelete ? <CircularProgress size={15} /> : <DeleteTrashIcon width='15px' />}
                      </span> */}
                    </Box>
                  </Paper>
                )
              })
            ) : (
              <Typography variant='body2' color='textSecondary' sx={{ textAlign: 'center', marginTop: '10px' }}>
                No Notes/Comments
              </Typography>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default NoteComponent
