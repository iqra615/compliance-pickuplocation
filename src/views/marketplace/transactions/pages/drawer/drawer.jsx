import { Divider, Drawer, Grid, IconButton, Typography, TextField, CircularProgress } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import MarketplaceConversionDrawerStructure from './drawer-detail'

const MarketplaceConversionDrawer = ({ data, open, handleReset }) => {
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
        <Typography variant='h5'>Marketplace Conversion Detail</Typography>
        <IconButton size='small' onClick={handleReset}>
          <CloseIcon className='text-2xl' />
        </IconButton>
      </div>
      <Divider />

      <MarketplaceConversionDrawerStructure data={data} />
    </Drawer>
  )
}

export default MarketplaceConversionDrawer
