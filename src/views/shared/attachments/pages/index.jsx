'use client'
import { Box, Button, CardContent, CircularProgress, Grid, Typography } from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import DocumentAttachmentMini from './attachment-mini'
import { Modules } from '@/utils/enums/enums'
import { addDocumentByBeneficiaryIdAction } from '@/redux/beneficiary/action'
import { updateOtherDocumentByCustomerIdAction } from '@/redux/customer/action'
import { addTransactionDocumentAction } from '@/redux/transaction/action'
import { updateOtherDocumentofBusinessDirectorsAction } from '@/redux/business/action'

const AttachmentUploadTypeDescription = ({ module = '', id = null, onFinish = () => {} }) => {
  const dispatch = useDispatch()
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {}
  })

  const [isFormSubmmiting, setIsFormSubmmiting] = useState(false)
  const [attachments, setAttachments] = useState([{ type: null, description: '', base64: null, fileName: '' }])
  const [attachmentErrors, setAttachmentErrors] = useState([])

  const handleFormSubmit = values => {
    const errors = {}
    attachments.forEach((attachment, index) => {
      const isFileProvided = !!attachment.base64
      const isDetailProvided = !!attachment.description
      const isTypeProvided = !!attachment.type

      console.log(isFileProvided, isDetailProvided, isTypeProvided)

      // Check if at least one field is provided
      if (isFileProvided || isDetailProvided || isTypeProvided) {
        if (!isFileProvided) {
          errors[`attachments[${index}].base64`] = {
            message: 'File is required'
          }
        }
        if (!isDetailProvided) {
          errors[`attachments[${index}].description`] = {
            message: 'Detail is required'
          }
        }
        if (!isTypeProvided) {
          errors[`attachments[${index}].type`] = {
            message: 'Document type is required'
          }
        }
      }
    })

    console.log(errors, attachments, '===attt')

    if (Object.keys(errors).length) {
      setAttachmentErrors(errors)
      return
    }

    console.log(errors, attachments, '===attt1')

    setIsFormSubmmiting(true)
    const payload = attachments.filter(
      attachment =>
        attachment.type !== null &&
        attachment.description !== '' &&
        attachment.base64 !== null &&
        attachment.fileName !== ''
    )

    const data = {
      id: id,
      payload: payload
    }

    if (module == Modules.BENEFICIARY) {
      dispatch(addDocumentByBeneficiaryIdAction(data)).then(res => {
        if (res?.payload?.status === 200) {
          setIsFormSubmmiting(false)
          onFinish(true)
        } else {
          setIsFormSubmmiting(false)
        }
      })
    } else if (module == Modules.CUSTOMER) {
      dispatch(updateOtherDocumentByCustomerIdAction(data)).then(res => {
        if (res?.payload?.status === 200) {
          setIsFormSubmmiting(false)
          onFinish(true)
        } else {
          setIsFormSubmmiting(false)
        }
      })
    } else if (module == Modules.TRANSACTION) {
      dispatch(addTransactionDocumentAction(data)).then(res => {
        if (res?.payload?.status === 200) {
          setIsFormSubmmiting(false)
          onFinish(true)
        } else {
          setIsFormSubmmiting(false)
        }
      })
    } else if (module == Modules.DIRECTOR) {
      const directorPayload = attachments.filter(
        attachment => attachment.type !== null && attachment.base64 !== null && attachment.fileName !== ''
      )

      const directorDate = {
        id: id,
        payload: directorPayload
      }

      dispatch(updateOtherDocumentofBusinessDirectorsAction(directorDate)).then(res => {
        if (res?.payload?.status === 200) {
          setIsFormSubmmiting(false)
          onFinish(true)
        } else {
          setIsFormSubmmiting(false)
        }
      })
    }
  }
  const onError = () => {
    toast.error('Please fill the required fields.')
  }

  const handleAttachmentChange = (index, field, value) => {
    const updatedAttachments = [...attachments]
    updatedAttachments[index][field] = value
    setAttachments(updatedAttachments)

    // Clear error message when the user interacts with the fields
    if (attachmentErrors[`attachments[${index}].${field}`]) {
      const newErrors = { ...attachmentErrors }
      delete newErrors[`attachments[${index}].${field}`]
      setAttachmentErrors(newErrors)
    }
  }

  const handleAddAttachment = () => {
    setAttachments([...attachments, { type: null, description: '', base64: null, fileName: '' }])
  }

  const handleRemoveAttachment = index => {
    // Prevent removal of the first attachment
    if (index === 0) return
    const updatedAttachments = attachments.filter((_, i) => i !== index)
    setAttachments(updatedAttachments)
  }

  return (
    <CardContent>
      <form noValidate onSubmit={handleSubmit(handleFormSubmit, onError)}>
        <Grid container spacing={6}>
          <Grid item xs={12} sm={12}>
            <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
              Documents <span style={{ color: 'red' }}> *</span>
            </Typography>
            <DocumentAttachmentMini
              attachments={attachments}
              onAttachmentChange={handleAttachmentChange}
              onAddAttachment={handleAddAttachment}
              onRemoveAttachment={handleRemoveAttachment}
              attachmentErrors={attachmentErrors}
              firstRemoveAllow={false}
              module={module}
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <Box display='flex' justifyContent='flex-end' mt={2}>
              <Button disabled={isFormSubmmiting} type='submit' variant='contained' color='primary'>
                {isFormSubmmiting ? <CircularProgress size={24} color='inherit' /> : ' Upload'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </CardContent>
  )
}

export default AttachmentUploadTypeDescription
