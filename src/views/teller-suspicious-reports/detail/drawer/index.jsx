import { Divider, Drawer, Grid, IconButton, Typography, TextField, CircularProgress } from '@mui/material'

import CloseIcon from '@assets/icons/svgs/close.svg'
import SuspiciousDetailPage from '../pages/detail'

const SuspiciousReportDetailDrawer = ({ createdBy = null, isLoading = false, susReportId, open, handleReset }) => {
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
        <Typography variant='h5'>Suspicious Detail</Typography>
        <IconButton size='small' onClick={handleReset}>
          <CloseIcon />
        </IconButton>
      </div>
      <Divider />
      <SuspiciousDetailPage createdBy={createdBy} susReportId={susReportId} />
    </Drawer>
  )
}

export default SuspiciousReportDetailDrawer
