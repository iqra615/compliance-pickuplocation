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
import { Modules } from '@/utils/enums/enums'
import TransactionsDocumentTypeLabelSelect from '@/components/shared/transaction-document-type-label-dropdown'
import { allowedFileTypes, allowedMbSize, maxFileSize } from '@/utils/contants/constants'
import toast from 'react-hot-toast'
const DocumentAttachmentMini = ({
  country = '',
  attachments,
  onAttachmentChange,
  onAddAttachment,
  onRemoveAttachment,
  attachmentErrors,
  firstRemoveAllow = true,
  isMandatory = true,
  module = '',
  maxAttachmentAllowed = 4
}) => {
  console.log(attachmentErrors, 'attachmenerro')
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
              {module == Modules.TRANSACTION ? (
                <>
                  <Grid item xs={12} md={4}>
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
                  </Grid>
                </>
              ) : (
                <>
                  {' '}
                  <Grid item xs={12} md={4}>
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
                </>
              )}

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
              <Grid item xs={12} md={4}>
                <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
                  Document (Maximum Size: {allowedMbSize}) {isMandatory && <span style={{ color: 'red' }}> *</span>}
                </Typography>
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

            {/* Remove Item Button */}
            <div className='flex flex-col justify-start border-is'>
              <IconButton size='small' onClick={() => onRemoveAttachment(index)}>
                {index === 0 && !firstRemoveAllow ? null : <CloseIcon className='text-actionActive' />}
              </IconButton>
            </div>
          </div>
        ))}

        {maxAttachmentAllowed == attachments.length ? (
          <>
            <Grid item xs={12}>
              <Tooltip arrow placement='right' title={`Only ${maxAttachmentAllowed} attachements are allowed`}>
                <Button size='small' variant='outlined' onClick={() => {}} startIcon={<AddIcon />}>
                  Add Item
                </Button>
              </Tooltip>
            </Grid>
          </>
        ) : (
          <>
            {' '}
            <Grid item xs={12}>
              <Button size='small' variant='outlined' onClick={onAddAttachment} startIcon={<AddIcon />}>
                Add Item
              </Button>
            </Grid>{' '}
          </>
        )}
      </Grid>
    </Grid>
  )
}

export default DocumentAttachmentMini
