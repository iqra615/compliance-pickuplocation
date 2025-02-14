'use client'
import { Box, Button, Grid, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import RegionInformation from '../../region-detail'
import PaymentTypeTabs from '../../payment-type-tabs'
import UserInformation from '../../user-information'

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
                <RegionInformation control={control} errors={errors} setValue={setValue} />
              </Grid>
              <Grid item xs={12} md={12}>
                <UserInformation control={control} errors={errors} setValue={setValue} />
              </Grid>
              <Grid item xs={12} md={12}>
                <PaymentTypeTabs />
              </Grid>
              <Grid item xs={12} sm={12}>
                <Box display='flex' justifyContent='flex-end'>
                  <Button
                    sx={{
                      backgroundColor: '#bd041d',
                      color: 'white'
                    }}
                    type='submit'
                    variant='contained'
                    color='primary'
                  >
                    Submit
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </Grid>
      </Grid>
    </>
  )
}

export default AddNewRegionPricing
