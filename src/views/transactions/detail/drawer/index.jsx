import { Divider, Drawer, Grid, IconButton, Typography, TextField, CircularProgress } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import AllTransactionSummary from '../pages'

const AllTransactionSummaryDrawer = ({ data, open, handleReset }) => {
  return (
    <Drawer
      open={open}
      anchor='right'
      variant='temporary'
      onClose={handleReset}
      ModalProps={{ keepMounted: true }}
      sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 900, md: 850 }, p: 2 } }} // Added padding to the Drawer
    >
      <div className='flex items-center justify-between pli-5 plb-4'>
        {/* Margin bottom for spacing */}
        <Typography variant='h5'>Transaction Summary</Typography>
        <IconButton size='small' onClick={handleReset}>
          <CloseIcon />
        </IconButton>
      </div>
      <Divider />

      <AllTransactionSummary data={data} />
    </Drawer>
  )
}

export default AllTransactionSummaryDrawer
