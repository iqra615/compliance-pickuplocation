'use client'

import { Box, Dialog, DialogTitle, Divider, Grid, IconButton, Typography } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import DocumentAttachmentFileds from '.'

const DocumentAttachmentUploadModal = ({
  isMultipleAttachmentUploadAllowed = true,
  onFinish = () => {},
  id = null,
  open = false,
  title = '',
  module = '',
  requesterId = null,
  isShowDocumentLabel = true,
  defaultTypes = [],
  handleClose = () => {},
  isDescriptionAllowed = true
}) => {
  return (
    <Dialog fullWidth open={open} onClose={() => {}} maxWidth='md'>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
        <IconButton
          edge='end'
          color='inherit'
          onClick={handleClose}
          aria-label='close'
          sx={{
            position: 'absolute',
            right: 30,
            top: 8
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <Grid className='m-2'>
        <Grid container>
          <Grid item xs={12}>
            <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
              <Typography variant='h5' sx={{ textAlign: 'left' }}>
                {title}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Typography
          variant='h6'
          sx={{
            paddingLeft: 4,
            width: '100%',
            textAlign: 'left'
          }}
        >
          Please choose the document(s) to upload.
        </Typography>
        <DocumentAttachmentFileds
          module={module}
          isDescriptionAllowed={isDescriptionAllowed}
          isMultipleAttachmentUploadAllowed={isMultipleAttachmentUploadAllowed}
          id={id}
          requesterId={requesterId}
          isShowDocumentLabel={isShowDocumentLabel}
          onFinish={onFinish}
          defaultTypes={defaultTypes}
        />
      </Grid>
    </Dialog>
  )
}

export default DocumentAttachmentUploadModal
