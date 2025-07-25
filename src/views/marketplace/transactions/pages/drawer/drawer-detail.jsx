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
    { label: 'Transaction #', value: data?.reference || 'N/A', colSpan: 4 },

    { label: 'Amount', value: data?.amount != null ? formatNumber(data.amount) : 'N/A', colSpan: 4 },
    { label: 'Currency', value: data?.currency || 'N/A', colSpan: 4 },

    { label: 'In Amount', value: data?.inAmount != null ? formatNumber(data.inAmount) : 'N/A', colSpan: 4 },
    { label: 'In Currency', value: data?.inCurrency || 'N/A', colSpan: 4 },

    { label: 'Out Amount', value: data?.outAmount != null ? formatNumber(data.outAmount) : 'N/A', colSpan: 4 },
    { label: 'Out Currency', value: data?.outCurrency || 'N/A', colSpan: 4 },

    // { label: 'Currency Rate', value: data?.currentRate || 'N/A', colSpan: 4 },

    { label: 'Date', value: data?.date || 'N/A', colSpan: 4 }
  ]

  // Buyer section
  const buyerData = data?.buyer
    ? [
        { label: 'Account #', value: data.buyer.accountNumber || 'N/A', colSpan: 4 },
        { label: 'Customer', value: data.buyer.customerName || 'N/A', colSpan: 4 },
        { label: 'Registration Number', value: data.buyer.customerRegistrationNumber || 'N/A', colSpan: 4 },
        { label: 'Payment Method', value: data.buyer.paymentMethod || 'N/A', colSpan: 4 },
        { label: 'Customer Contact', value: data.buyer.customerContact || 'N/A', colSpan: 4 },
        { label: 'Authorized', value: data.buyer.customerAuthorized ? 'Yes' : 'No', colSpan: 4 },
        { label: 'Postal Code', value: data.buyer.customerPostalCode || 'N/A', colSpan: 4 },
        { label: 'Customer Address', value: data.buyer.address || 'N/A', colSpan: 8 }
      ]
    : []

  // Seller section
  const sellerData = data?.seller
    ? [
        { label: 'Account #', value: data.seller.accountNumber || 'N/A', colSpan: 4 },
        { label: 'Customer', value: data.seller.customerName || 'N/A', colSpan: 4 },
        { label: 'Registration Number', value: data.seller.customerRegistrationNumber || 'N/A', colSpan: 4 },
        { label: 'Payment Method', value: data.seller.paymentMethod || 'N/A', colSpan: 4 },
        { label: 'Customer Contact', value: data.seller.customerContact || 'N/A', colSpan: 4 },
        { label: 'Authorized', value: data.seller.customerAuthorized ? 'Yes' : 'No', colSpan: 4 },
        { label: 'Postal Code', value: data.seller.customerPostalCode || 'N/A', colSpan: 4 },
        { label: 'Customer Address', value: data.seller.address || 'N/A', colSpan: 8 }
      ]
    : []

  return (
    <Box p={2}>
      <Grid container spacing={4}>
        {/* Transaction Details Section */}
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
                  <Grid item xs={item.colSpan} sm={item.colSpan} md={item.colSpan} key={idx}>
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

        {/* Buyer Section */}
        {buyerData.length > 0 && (
          <Grid item xs={12}>
            <Card>
              <CardHeader
                sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
                title={<Typography variant='h6'>Buyer Details</Typography>}
              />
              <Divider />
              <CardContent>
                <Grid container spacing={12}>
                  {buyerData.map((item, idx) => (
                    <Grid item xs={item.colSpan} sm={item.colSpan} md={item.colSpan} key={idx}>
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
        )}

        {/* Seller Section */}
        {sellerData.length > 0 && (
          <Grid item xs={12}>
            <Card>
              <CardHeader
                sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
                title={<Typography variant='h6'>Seller Details</Typography>}
              />
              <Divider />
              <CardContent>
                <Grid container spacing={12}>
                  {sellerData.map((item, idx) => (
                    <Grid item xs={item.colSpan} sm={item.colSpan} md={item.colSpan} key={idx}>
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
        )}
      </Grid>
    </Box>
  )
}

export default MarketplaceConversionDrawerStructure
