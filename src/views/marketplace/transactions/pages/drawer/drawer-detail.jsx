import { Grid, Box, Typography, Card, CardHeader, CardContent, Divider, Chip, TextField } from '@mui/material'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { formatNumber } from '@/utils/contants/constants'

const FONT_SIZE = '1.03rem'

const getStatusColor = status => {
  switch (status) {
    case 'IN_TRANSIT':
      return 'warning'
    case 'CANCELLED':
      return 'red'
    default:
      return 'success'
  }
}

const MarketplaceConversionDrawerStructure = ({ data }) => {
  // Transaction Details container (filtered fields)
  const summaryData = [
    { label: 'Transaction #', value: data?.reference || 'N/A' },
    { label: 'Customer', value: data?.customerName || 'N/A' },
    { label: 'Account #', value: data?.accountNumber || 'N/A' },
    { label: 'Amount', value: data?.amount != null ? formatNumber(data.amount) : 'N/A' },
    { label: 'In Currency', value: data?.currency || 'N/A' },
    // { label: 'Out Amount', value: data?.outAmount != null ? formatNumber(data.outAmount) : 'N/A' },
    { label: 'Out Currency', value: data?.currency || 'N/A' },
    { label: 'Currency Rate', value: data?.currentRate || 'N/A' },
    { label: 'Net Rate', value: data?.netRate || 'N/A' }
  ]

  const handleMarkAsComplete = async () => {
    try {
      const response = await dispatch(updateTransactionStatusToCompete(data?.referenceId))
      if (response?.error) {
        toast.error(`${response?.payload || 'Failed to mark as complete'}`)
      } else {
        toast.success('Transaction marked as complete!')
        // Update status in UI if response contains status
        if (response?.payload?.status) {
          setStatusData(prev => [
            { ...prev[0], value: response.payload.status || 'N/A', color: getStatusColor(response.payload.status) },
            prev[1]
          ])
        }
      }
    } catch (err) {
      toast.error('An error occurred while marking as complete')
    }
  }

  return (
    <Box p={2}>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
              title={<Typography variant='h6'>Transaction Details</Typography>}
            />
            <Divider />
            <CardContent>
              <Grid container spacing={12}>
                {summaryData.map((item, idx) => (
                  <Grid item xs={12} sm={6} md={4} key={idx}>
                    <Typography variant='body1' color='textSecondary' sx={{ fontSize: FONT_SIZE }}>
                      {item.label}
                    </Typography>
                    <Typography variant='subtitle1' sx={{ fontWeight: 600, fontSize: FONT_SIZE, color: '#000' }}>
                      {item.value}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default MarketplaceConversionDrawerStructure
