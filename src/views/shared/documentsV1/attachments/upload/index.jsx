'use client'
import { Box, Button, CardContent, CircularProgress, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { FeatureEnums } from '@/utils/enums/enums'
import UploadDocumentComponent from './attachment-upload'
import { addBusinessDocumnentByBusinessIdAction } from '@/redux/business/action'

const DocumentAttachmentFileds = ({
  isMultipleAttachmentUploadAllowed = true,
  requesterId = null,
  module = '',
  id = null,
  onFinish = () => {},
  defaultTypes = [],
  isShowDocumentLabel = true,
  isDescriptionAllowed = true
}) => {
  const dispatch = useDispatch()
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {}
  })

  const { userInfo } = useSelector(state => state.authUser)
  const { teller } = userInfo
  const [isFormSubmmiting, setIsFormSubmmiting] = useState(false)

  const initialValues = isDescriptionAllowed
    ? { type: null, description: '', base64: null, fileName: '', isDisable: false }
    : { type: null, base64: null, fileName: '', isDisable: false }
  const [attachments, setAttachments] = useState([initialValues])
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
        if (isDescriptionAllowed && !isDetailProvided) {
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

    if (Object.keys(errors).length) {
      setAttachmentErrors(errors)
      return
    }

    setIsFormSubmmiting(true)

    const payload = isDescriptionAllowed
      ? attachments
          .filter(
            attachment =>
              attachment.type !== null &&
              attachment.description !== '' &&
              attachment.base64 !== null &&
              attachment.fileName !== ''
          )
          .map(({ isDisable, ...attachment }) => attachment)
      : attachments
          .filter(attachment => attachment.type !== null && attachment.base64 !== null && attachment.fileName !== '')
          .map(({ isDisable, ...attachment }) => attachment)

    if (payload?.length == 0) {
      setIsFormSubmmiting(false)
      toast.error('Please fill Required Fields!')
      return
    }

    const data = {
      id: id,
      payload: payload
    }

    if (module == FeatureEnums.BENEFICIARY) {
    } else if (module == FeatureEnums.CUSTOMER) {
    } else if (module === FeatureEnums.EMPLOYEE) {
    } else if (module == FeatureEnums.TRANSACTIONS) {
    } else if (module == FeatureEnums.BUSINESS) {
      const payloadForBusiness = {
        businessId: id,
        payload: payload[0]
      }
      dispatch(addBusinessDocumnentByBusinessIdAction(payloadForBusiness)).then(res => {
        if (res?.payload?.status == 200) {
          onFinish()
        }
        setIsFormSubmmiting(false)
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
    if (isDescriptionAllowed) {
      setAttachments([...attachments, { type: null, description: '', base64: null, fileName: '', isDisable: false }])
    } else {
      setAttachments([...attachments, { type: null, base64: null, fileName: '', isDisable: false }])
    }
  }

  const handleRemoveAttachment = index => {
    // Prevent removal of the first attachment
    if (index === 0) return
    const updatedAttachments = attachments.filter((_, i) => i !== index)
    setAttachments(updatedAttachments)
  }

  useEffect(() => {
    if (defaultTypes?.length > 0) {
      const defaultValues = defaultTypes.map(item => {
        return {
          type: item,
          description: '',
          base64: null,
          fileName: '',
          isDisable: true
        }
      })
      setAttachments(defaultValues)
    }
  }, [defaultTypes])
  return (
    <CardContent>
      <form noValidate onSubmit={handleSubmit(handleFormSubmit, onError)} autoComplete='off'>
        <Grid container spacing={6}>
          <Grid item xs={12} sm={12}>
            {isShowDocumentLabel && (
              <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
                Documents <span style={{ color: 'red' }}> *</span>
              </Typography>
            )}
            <UploadDocumentComponent
              isMultipleAttachmentUploadAllowed={isMultipleAttachmentUploadAllowed}
              attachments={attachments}
              onAttachmentChange={handleAttachmentChange}
              onAddAttachment={handleAddAttachment}
              onRemoveAttachment={handleRemoveAttachment}
              attachmentErrors={attachmentErrors}
              firstRemoveAllow={false}
              country={teller?.country}
              module={module}
              isDescriptionAllowed={isDescriptionAllowed}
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

export default DocumentAttachmentFileds
