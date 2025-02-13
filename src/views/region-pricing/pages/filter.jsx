'use client'
import { Box, Button, CircularProgress, Grid } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const RegionPricingFilter = () => {
  const [isAddNewRegionClicked, setIsAddNewRegionClicked] = useState(false)
  const router = useRouter()
  const handleAddNewRegionPricingClicked = () => {
    setIsAddNewRegionClicked(true)
    router.push('/region-pricing/add-new')
  }
  return (
    <>
      <Grid
        container
        sx={{
          backgroundColor: '#F3F4F6',
          padding: '16px'
        }}
      >
        <Grid item xs={12} sm={4}></Grid>
        <Grid item xs={12} sm={4}>
          <Box display='flex' justifyContent='flex-end'>
            <Button
              size='small'
              disabled={isAddNewRegionClicked}
              variant='contained'
              color='secondary'
              sx={{
                backgroundColor: 'black',
                color: 'white',
                '&:hover': { backgroundColor: 'black', color: 'white' }
              }}
              onClick={handleAddNewRegionPricingClicked}
            >
              {isAddNewRegionClicked ? <CircularProgress size={24} color='inherit' /> : 'Add New Region Pricing'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default RegionPricingFilter
