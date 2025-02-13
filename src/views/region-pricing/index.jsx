import { Box, Grid, Typography } from '@mui/material'
import RegionPricingPage from './pages'

const RegionPricingMainPage = () => {
  return (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={12}>
        <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
          <Typography variant='h5' sx={{ textAlign: 'left' }}>
            Region Pricing
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} sm={12}>
        <RegionPricingPage />
      </Grid>
    </Grid>
  )
}

export default RegionPricingMainPage
