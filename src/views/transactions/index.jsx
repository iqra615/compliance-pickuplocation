'use client'
import { Box, Button, Grid, Typography } from '@mui/material'

import { useRouter } from 'next/navigation'
import BackIcon from '@assets/icons/svgs/back.svg'
import AllTransactionStatusPage from './pages'

const AllTranscationPage = ({
  isReportableTransaction = false,
  title = '',
  requesterId = null,
  transactionType = null
}) => {
  const router = useRouter()
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} sm={12}>
        <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
          <Typography variant='h5' sx={{ textAlign: 'left' }}>
            {title ? title : 'All'} Transactions
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={12}>
        <AllTransactionStatusPage
          isReportableTransaction={isReportableTransaction}
          requesterId={requesterId}
          transactionType={transactionType}
        />
      </Grid>
    </Grid>
  )
}

export default AllTranscationPage
