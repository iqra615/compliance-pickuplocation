'use client'
import { Dialog, DialogTitle, IconButton, Grid, Box, Typography, Drawer, Divider } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import RequesterTransactionHistory from './pages/transaction-history'

const RequesterTransactionHistoryModal = ({ title = '', open, setOpen, requesterId = null }) => {
  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Drawer
      open={open}
      anchor='right'
      variant='temporary'
      onClose={handleClose}
      ModalProps={{ keepMounted: true }}
      sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 1500, md: 1500 }, p: 2 } }} // Added padding to the Drawer
    >
      <div className='flex items-center justify-end pli-5 plb-4'>
        <IconButton size='small' onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </div>
      <Divider />
      <div className='mt-3'>
        <RequesterTransactionHistory title={title} requesterId={requesterId} />
      </div>
    </Drawer>
  )
  // return (
  //   <Dialog fullWidth open={open} onClose={handleClose} maxWidth='xl'>
  //     <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
  //       <IconButton
  //         edge='end'
  //         color='inherit'
  //         onClick={handleClose}
  //         aria-label='close'
  //         sx={{
  //           position: 'absolute',
  //           right: 30,
  //           top: 8
  //         }}
  //       >
  //         <CloseIcon />
  //       </IconButton>
  //     </DialogTitle>

  //     <Grid className='m-2'>
  //       <RequesterTransactionHistory requesterId={requesterId} />
  //     </Grid>
  //   </Dialog>
  // )
}

export default RequesterTransactionHistoryModal
