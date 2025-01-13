'use client'

import { Box, Dialog, DialogTitle, Divider, Grid, Typography } from '@mui/material'
import AttachmentUploadTypeDescription from '../pages'

const AttachmentUploadModal = ({
  onFinish = () => {},
  id = null,
  open = false,
  setOpen = () => {},

  title = '',
  module = ''
}) => {
  const handleClose = () => {
    onFinish(false)
  }

  return (
    <Dialog fullWidth open={open} onClose={handleClose} maxWidth='md'>
      <DialogTitle variant='h4' className=''></DialogTitle>
      <Grid className='m-2'>
        <Grid container>
          <Grid item xs={12}>
            <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
              <Typography variant='h4' sx={{ textAlign: 'left' }}>
                {title}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Typography
          variant='h6'
          sx={{
            paddingLeft: 6,
            width: '100%',
            textAlign: 'left'
          }}
        >
          Please choose the document(s) to upload.
        </Typography>
        <AttachmentUploadTypeDescription module={module} id={id} onFinish={onFinish} />
      </Grid>
    </Dialog>
  )
}

export default AttachmentUploadModal
