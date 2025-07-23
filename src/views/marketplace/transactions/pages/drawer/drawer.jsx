import { Divider, Drawer, Grid, IconButton, Typography, TextField, CircularProgress } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'
import MarketplaceConversionDrawerStructure from './drawer-detail'
import { getReportableConversionDetails } from '@/redux/marketplace/service'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { previousDay } from 'date-fns'

const MarketplaceConversionDrawer = ({ data, open, handleReset }) => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)
  const [conversionDetails, setConversionDetails] = useState(null)

  useEffect(() => {
    if (data?.eventId) {
      setLoading(true)
      getReportableConversionDetails(data.eventId)
        .then(response => {
          if (Array.isArray(response?.data)) {
            const seller = response.data.find(item => item.offerType === 'SELL') || null
            const buyer = response.data.find(item => item.offerType === 'BUY') || null
            const mergedDetails = {
              ...data,
              seller,
              buyer
            }
            console.log('Conversion Details:', mergedDetails)
            setConversionDetails(mergedDetails)
          } else {
            setConversionDetails(null)
          }
        })
        .catch(error => {
          console.error('Error fetching conversion details:', error)
          setConversionDetails(null)
        })
        .finally(() => {
          setLoading(false)
        })
    }
  }, [data])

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

      {loading ? (
        <div className='flex justify-center items-center mt-4 w-full h-screen'>
          <CircularProgress />
        </div>
      ) : (
        <MarketplaceConversionDrawerStructure data={conversionDetails} />
      )}
    </Drawer>
  )
}

export default MarketplaceConversionDrawer
