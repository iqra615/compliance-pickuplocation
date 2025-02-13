'use client'
import { Box, Grid, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import RegionInformation from '../../region-detail'
import PaymentTypeTabs from '../../payment-type-tabs'

const AddNewRegionPricing = () => {
  const {
    control,
    reset: resetForm,
    handleSubmit,
    setError,
    setValue,
    trigger,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: {}
  })

  const handleFormNewRegionPricingSubmit = () => {}
  const onError = () => {
    toast.error('Please fill the required fields.')
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12} sm={12}>
          <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
            <Typography variant='h5' sx={{ textAlign: 'left' }}>
              Add New Region Pricing
            </Typography>
          </Box>
        </Grid>
        <Grid container item xs={12} md={12}>
          <form
            className='w-full'
            noValidate
            onSubmit={handleSubmit(handleFormNewRegionPricingSubmit, onError)}
            autoComplete='off'
          >
            <Grid container spacing={6}>
              <Grid item xs={12} md={12}>
                <RegionInformation />
              </Grid>
              <Grid item xs={12} md={12}>
                <PaymentTypeTabs />
              </Grid>
            </Grid>
          </form>
        </Grid>
      </Grid>
    </>
  )
}

export default AddNewRegionPricing
