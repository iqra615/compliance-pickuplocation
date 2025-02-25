'use client'
import { Dialog, DialogTitle, IconButton, Grid, Box, Typography } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import RequesterTransactionHistory from './pages/transaction-history'

const RequesterTransactionHistoryModal = ({ open, setOpen, requesterId = null }) => {
  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog fullWidth open={open} onClose={handleClose} maxWidth='xl'>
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
        <RequesterTransactionHistory requesterId={requesterId} />
      </Grid>
    </Dialog>
  )
}

export default RequesterTransactionHistoryModal
