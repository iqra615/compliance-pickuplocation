import { Divider, Drawer, Grid, IconButton, Typography, TextField, CircularProgress } from '@mui/material'

import CloseIcon from '@assets/icons/svgs/close.svg'
import BusinessFullDetailPage from '../pages'

const BusinessFullDetailDrawer = ({ businessData = null, open, handleReset }) => {
  return (
    <Drawer
      open={open}
      anchor='right'
      variant='temporary'
      onClose={handleReset}
      ModalProps={{ keepMounted: true }}
      sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 600, md: 600 }, p: 2 } }} // Added padding to the Drawer
    >
      <div className='flex items-center justify-between pli-5 plb-4'>
        {/* Margin bottom for spacing */}
        <Typography variant='h5'>Business Detail</Typography>
        <IconButton size='small' onClick={handleReset}>
          <CloseIcon />
        </IconButton>
      </div>
      <Divider />
      <BusinessFullDetailPage businessData={businessData} />
    </Drawer>
  )
}

export default BusinessFullDetailDrawer
