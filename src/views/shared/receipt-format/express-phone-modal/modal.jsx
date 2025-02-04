'use client'
import { Dialog, DialogTitle, IconButton, Grid, Box, Typography } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'

import ExpressConversionPhoneNumber from '.'

const ExpressConversionPhoneNumberModal = ({ transactionId, open, setOpen }) => {
  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog fullWidth open={open} onClose={() => {}} maxWidth='sm'>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
        <Grid item xs={12} sm={12}>
          <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
            <Typography variant='h6' sx={{ textAlign: 'left' }}>
              Send SMS
            </Typography>
          </Box>
        </Grid>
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

      <Grid className=''>
        <ExpressConversionPhoneNumber transactionId={transactionId} onFinalFinish={handleClose} />
      </Grid>
    </Dialog>
  )
}

export default ExpressConversionPhoneNumberModal
