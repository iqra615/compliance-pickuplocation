import { Divider, Drawer, Grid, IconButton, Typography, TextField, CircularProgress } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import BeneficiaryAllInformation from './beneficiary-full-detail'

const BeneficiaryAllInformationModal = ({
  type = null,
  createdBy = null,
  isLoading = false,
  beneficiaryId,
  open,
  handleReset
}) => {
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
        <Typography variant='h5'>Beneficiary Detail</Typography>
        <IconButton size='small' onClick={handleReset}>
          <CloseIcon />
        </IconButton>
      </div>
      <Divider />
      <BeneficiaryAllInformation type={type} createdBy={createdBy} beneficiaryId={beneficiaryId} />
    </Drawer>
  )
}

export default BeneficiaryAllInformationModal
