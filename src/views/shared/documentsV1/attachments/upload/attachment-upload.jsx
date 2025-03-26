'use client'

import {
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery
} from '@mui/material'
import classNames from 'classnames'

import CloseIcon from '@assets/icons/svgs/close.svg'
import AddIcon from '@assets/icons/svgs/add.svg'
import CloseRISvgIcon from '@assets/icons/svgs/close-line.svg'
import DocumentTypeLabelSelect from '@/components/shared/document-type-label-dropdown'
import { allowedFileTypes, allowedMbSize, maxFileSize } from '@/utils/contants/constants'
import toast from 'react-hot-toast'
import { FeatureEnums } from '@/utils/enums/enums'
import TransactionsDocumentTypeLabelSelect from '@/components/shared/transaction-document-type-label-dropdown'
import BusinessDocumentTypeDropdown from '@/components/shared/dropdowns/business-document-type'
const UploadDocumentComponent = ({
  isMultipleAttachmentUploadAllowed = true,
  country = '',
  attachments,
  onAttachmentChange,
  onAddAttachment,
  onRemoveAttachment,
  attachmentErrors,
  firstRemoveAllow = true,
  isMandatory = true,
  module = '',
  isDescriptionAllowed = true
}) => {
  const handleFileUpload = (index, event) => {
    const { files } = event.target
    if (files && files.length > 0) {
      const file = files[0]
      const fileType = file.name.split('.').pop()?.toLowerCase()

      const reader = new FileReader()

      if (!allowedFileTypes.includes(fileType)) {
        toast.error('Unsupported file type. Allowed types: ' + allowedFileTypes.join(', '))
        return
      }

      // Validate file size
      if (file.size > maxFileSize) {
        toast.error(`File exceeds the maximum size of ${allowedMbSize}`)
        return
      }

      reader.onloadend = () => {
        const base64String = reader.result.split(',')[1]
        onAttachmentChange(index, 'base64', base64String)
        onAttachmentChange(index, 'fileName', file.name)
      }

      reader.readAsDataURL(file) // Convert file to base64
    }
  }

  const getMdSize = () => {
    if (isDescriptionAllowed) {
      return 4
    } else {
      return 6
    }
  }

  return (
    <Grid container spacing={0}>
      <Grid item xs={12}>
        {attachments.map((attachment, index) => (
          <div
            key={index}
            className={classNames('repeater-item flex relative mbe-4 border rounded', {
              'gap-5': true // Adjust as necessary
            })}
            style={{ padding: '16px' }}
          >
            <Grid container spacing={5}>
              {module == FeatureEnums.TRANSACTIONS && (
                <Grid item xs={12} md={getMdSize()}>
                  {attachment?.isDisable ? (
                    <>
                      <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
                        Document Type {isMandatory && <span style={{ color: 'red' }}> *</span>}
                      </Typography>
                      <TextField size='small' disabled fullWidth value={attachment.type} />
                    </>
                  ) : (
                    <TransactionsDocumentTypeLabelSelect
                      isMandatory={isMandatory}
                      country={country}
                      label='Document Type'
                      selectedDocumentType={attachment.type}
                      onChange={newItem => {
                        if (newItem) {
                          onAttachmentChange(index, 'type', newItem.label)
                        } else {
                          onAttachmentChange(index, 'type', null)
                        }
                      }}
                      errorMsg={
                        attachmentErrors[`attachments[${index}].type`] &&
                        attachmentErrors[`attachments[${index}].type`].message
                      }
                    />
                  )}
                </Grid>
              )}
              {module == FeatureEnums.CUSTOMER && (
                <Grid item xs={12} md={getMdSize()}>
                  <DocumentTypeLabelSelect
                    isMandatory={isMandatory}
                    country={country}
                    label='Document Type'
                    selectedDocumentType={attachment.type}
                    onChange={newItem => {
                      if (newItem) {
                        onAttachmentChange(index, 'type', newItem.label)
                      } else {
                        onAttachmentChange(index, 'type', null)
                      }
                    }}
                    errorMsg={
                      attachmentErrors[`attachments[${index}].type`] &&
                      attachmentErrors[`attachments[${index}].type`].message
                    }
                  />
                </Grid>
              )}
              {module == FeatureEnums.BUSINESS && (
                <Grid item xs={12} md={getMdSize()}>
                  <BusinessDocumentTypeDropdown
                    isMandatory={isMandatory}
                    country={country}
                    label='Document Type'
                    selectedDocumentType={attachment.type}
                    onChange={newItem => {
                      if (newItem) {
                        onAttachmentChange(index, 'type', newItem.type)
                      } else {
                        onAttachmentChange(index, 'type', null)
                      }
                    }}
                    errorMsg={
                      attachmentErrors[`attachments[${index}].type`] &&
                      attachmentErrors[`attachments[${index}].type`].message
                    }
                  />
                </Grid>
              )}

              {isDescriptionAllowed && (
                <Grid item xs={12} md={4}>
                  <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
                    Description {isMandatory && <span style={{ color: 'red' }}> *</span>}
                  </Typography>
                  <TextField
                    size='small'
                    fullWidth
                    value={attachment.description}
                    onChange={e => onAttachmentChange(index, 'description', e.target.value)}
                    error={!!attachmentErrors[`attachments[${index}].description`]}
                    helperText={
                      attachmentErrors[`attachments[${index}].description`] &&
                      attachmentErrors[`attachments[${index}].description`].message
                    }
                  />
                </Grid>
              )}
              <Grid item xs={12} md={getMdSize()}>
                <Tooltip
                  arrow
                  placement='left'
                  title={
                    <span style={{}}>
                      Accepted format:{' '}
                      {allowedFileTypes.map(
                        (val, index) => `${val}${index !== allowedFileTypes.length - 1 ? ', ' : ''}`
                      )}
                    </span>
                  }
                >
                  <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
                    Document (Maximum Size: {allowedMbSize}) {isMandatory && <span style={{ color: 'red' }}> *</span>}
                  </Typography>
                </Tooltip>
                <Box display='flex' alignItems='center' sx={{ mb: 1 }}>
                  <TextField
                    size='small'
                    placeholder='No file chosen'
                    variant='outlined'
                    value={attachment.fileName}
                    sx={{ flex: 1, mr: 1 }}
                    InputProps={{
                      readOnly: true,
                      endAdornment: attachment.fileName ? (
                        <InputAdornment position='end'>
                          <IconButton
                            size='small'
                            edge='end'
                            onClick={() => {
                              onAttachmentChange(index, 'fileName', '')
                              onAttachmentChange(index, 'base64', null)
                            }}
                          >
                            <CloseRISvgIcon width={24} height={24} />
                          </IconButton>
                        </InputAdornment>
                      ) : null
                    }}
                  />
                  <Button component='label' variant='outlined' sx={{ flex: '0 0 30%' }}>
                    Choose
                    <input hidden type='file' onChange={e => handleFileUpload(index, e)} />
                  </Button>
                </Box>
                {attachmentErrors[`attachments[${index}].base64`] && (
                  <Typography variant='caption' color='error'>
                    {attachmentErrors[`attachments[${index}].base64`].message}
                  </Typography>
                )}
              </Grid>
            </Grid>

            <div className='flex justify-between items-center border-is'>
              <IconButton
                sx={{
                  display: 'flex flex-col',
                  justifyContent: 'center',
                  alignItems: 'center'
                  // marginTop: '6px'
                }}
                size='small'
                onClick={() => onRemoveAttachment(index)}
              >
                {index === 0 && !firstRemoveAllow ? null : <CloseIcon className='text-actionActive' />}
              </IconButton>
            </div>
          </div>
        ))}
        {isMultipleAttachmentUploadAllowed && (
          <Grid item xs={12}>
            <Button size='small' variant='contained' onClick={onAddAttachment} startIcon={<AddIcon />}>
              Add Item
            </Button>
          </Grid>
        )}
      </Grid>
    </Grid>
  )
}

export default UploadDocumentComponent
