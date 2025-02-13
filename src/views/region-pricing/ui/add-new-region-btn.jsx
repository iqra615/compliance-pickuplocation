'use client'
import { Button, CircularProgress } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const AddNewRegionPricingBtn = () => {
  const [isAddNewRegionClicked, setIsAddNewRegionClicked] = useState(false)
  const router = useRouter()
  const handleAddNewRegionPricingClicked = () => {
    setIsAddNewRegionClicked(true)
    router.push('/region-pricing/add-new')
  }
  return (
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
  )
}

export default AddNewRegionPricingBtn
