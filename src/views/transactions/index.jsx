'use client'
import { Box, Button, Grid, Typography } from '@mui/material'

import { useRouter } from 'next/navigation'
import BackIcon from '@assets/icons/svgs/back.svg'
import AllTransactionStatusPage from './pages'

const AllTranscationPage = ({}) => {
  const router = useRouter()
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} sm={12}>
        <Button
          variant='outlined'
          color='secondary'
          onClick={() => {
            router.back()
          }}
          sx={{ fontSize: '0.72rem', display: 'flex', alignItems: 'center' }}
        >
          <BackIcon />
          <span className='ml-2'>Go Back</span>
        </Button>
      </Grid>
      <Grid item xs={12} sm={12}>
        <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
          <Typography variant='h5' sx={{ textAlign: 'left' }}>
            {'All Transactions'}
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={12}>
        <AllTransactionStatusPage />
      </Grid>
    </Grid>
  )
}

export default AllTranscationPage
