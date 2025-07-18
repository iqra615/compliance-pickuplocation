import { Grid, Box, Typography, Card, CardHeader, CardContent, Divider, Chip, TextField } from '@mui/material'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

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
  const [statusData] = useState([
    { label: 'Status', value: data?.status || 'N/A', color: getStatusColor(data?.status) },
    { label: 'Compliance Status', value: 'N/A', color: 'red' }
  ])

  const timeData = [
    { label: 'Pickup Company', value: 'N/A' },
    { label: 'Pickup Date', value: 'N/A' },
    { label: 'Pickup Cost', value: 'N/A' },
    { label: 'Dropoff Company', value: 'N/A' },
    { label: 'Dropoff Date', value: 'N/A' },
    { label: 'Dropoff Cost', value: 'N/A' }
  ]
  const showTimeSection = false

  const summaryData = [
    { label: 'Transaction #', value: data?.reference || 'N/A' },
    { label: 'Customer', value: 'N/A' },
    { label: 'Account #', value: 'N/A' },
    { label: 'In Amount', value: data?.amount != null ? data.amount : 'N/A' },
    { label: 'In Currency', value: data?.currency || 'N/A' },
    { label: 'Out Amount', value: data?.outAmount != null ? data.outAmount : 'N/A' },
    { label: 'Out Currency', value: data?.currency || 'N/A' },
    { label: 'Trx Fees', value: 'N/A' },
    { label: 'Del Fees (CAD)', value: 'N/A' },
    { label: 'Is Self Pickup', value: 'N/A' },
    { label: 'Currency Rate', value: 'N/A' },
    { label: 'Net Rate', value: 'N/A' }
  ]

  const validateCost = (cost, deliveryFees, otherCost = 0, type = '') => {
    const num = parseFloat(cost)
    const delivery = parseFloat(deliveryFees) || 0
    const other = parseFloat(otherCost) || 0
    if (isNaN(num) || num < 0) return false
    if (cost.match(/\.\d{3,}/)) return false

    return num + other <= delivery
  }

  const updateStatus = response => {
    if (response?.payload && response.payload.status) {
      setStatusData(prev => [
        { ...prev[0], value: response.payload.status || 'N/A', color: getStatusColor(response.payload.status) },
        prev[1]
      ])
    }
  }

  const updateScreenWithPayload = payload => {
    // Only update fields that are not null or undefined
    if (payload.pickUpConfirmedDate != null) {
      data.pickUpConfirmedDate = payload.pickUpConfirmedDate
    }
    if (payload.pickedUpCost != null) {
      data.pickedUpCost = payload.pickedUpCost
    }
    if (payload.dropOffConfirmedDate != null) {
      data.dropOffConfirmedDate = payload.dropOffConfirmedDate
    }
    if (payload.droppedCost != null) {
      data.droppedCost = payload.droppedCost
    }
    if (payload.pickUpCompany != null) {
      data.pickUpCompany = payload.pickUpCompany
    }
    if (payload.dropCompany != null) {
      data.dropCompany = payload.dropCompany
    }
    if (payload.status != null) {
      setStatusData(prev => [
        { ...prev[0], value: payload.status || 'N/A', color: getStatusColor(payload.status) },
        prev[1]
      ])
    }
  }

  const handleAction = type => async values => {
    const key = type === 'pickup' ? 'pickupCost' : 'dropoffCost'
    const courierId = type === 'pickup' ? pickupCourierId : dropoffCourierId
    if (!courierId) {
      if (type === 'pickup') setPickupCourierError('Please select a courier company for pickup.')
      if (type === 'drop') setDropoffCourierError('Please select a courier company for drop off.')
      return
    } else {
      if (type === 'pickup') setPickupCourierError('')
      if (type === 'drop') setDropoffCourierError('')
    }

    // const otherCost = type === 'pickup' ? parseFloat(data?.droppedCost) || 0 : parseFloat(data?.pickedUpCost) || 0
    // if (!validateCost(values[key], data?.deliveryFees, otherCost, type)) {
    //   return {
    //     error: `Invalid ${type} cost. Must be a positive number with up to 2 decimal places and the sum of pickup and dropoff costs must not exceed delivery fees (${data?.deliveryFees}).`
    //   }
    // }

    setLoading(prev => ({ ...prev, [type]: true }))
    try {
      const action =
        type === 'pickup'
          ? {
              pickUpConfirmed: true,
              pickedUpCost: parseFloat(values[key]).toFixed(2),
              pickUpCompanyId: courierId,
              dropOffConfirmed: false,
              droppedCost: 0.0
            }
          : {
              dropOffConfirmed: true,
              droppedCost: parseFloat(values[key]).toFixed(2),
              dropUpCompanyId: courierId,
              pickUpConfirmed: false,
              pickedUpCost: 0.0
            }

      console.log(action)

      const response = await dispatch(updatePickupAndDropDetails({ id: data?.referenceId, payload: action }))

      // if response status is 409 show response in toast
      if (response?.error) {
        toast.error(`${response?.payload || 'Invalid request'}`)
        return
      }

      if (response?.payload) {
        updateScreenWithPayload(response.payload)
        if (type === 'pickup') setShowPickup(false)
        if (type === 'drop') setShowDropoff(false)
      }
    } finally {
      setLoading(prev => ({ ...prev, [type]: false }))
    }
  }

  // function to check if Mark as Complete should be shown
  const shouldShowMarkAsComplete = parseFloat(data?.deliveryFees) === 0 && data?.isSelfPickup === true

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

  // Hide actions if status is COMPLETE
  const isComplete = statusData[0]?.value === 'COMPLETE'

  // Extract denomination data if offer type is SELL
  const isSellOffer = data?.offerResponse?.offerType === 'SELL'
  const denominationList = Array.isArray(data?.offerResponse?.offerDenominationResponses)
    ? data.offerResponse.offerDenominationResponses
    : []

  // Disable pickup/dropoff if transaction is cancelled
  const isCancelled = data?.transactionStatus === 'CANCELLED'

  return (
    <Box p={2}>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
              title={<Typography variant='h6'>Transaction Status</Typography>}
            />
            <Divider />
            <CardContent>
              <Grid container spacing={8}>
                {statusData.map((stat, idx) => (
                  <Grid item xs={12} sm={6} md={6} key={idx}>
                    <Typography variant='body1' sx={{ fontSize: FONT_SIZE, fontWeight: 500 }}>
                      {stat.label}
                    </Typography>
                    <Typography
                      variant='subtitle1'
                      sx={{ color: `${stat.color}.main`, fontWeight: 600, fontSize: FONT_SIZE }}
                    >
                      {stat.value}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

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

        {showTimeSection && (
          <Grid item xs={12}>
            <Card>
              <CardHeader
                sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
                title={<Typography variant='h6'>Time</Typography>}
              />
              <Divider />
              <CardContent>
                <Grid container spacing={8}>
                  {timeData.map((item, idx) => (
                    <Grid item xs={12} sm={4} md={4} key={idx}>
                      <Typography variant='body1' color='textSecondary' sx={{ fontSize: FONT_SIZE }}>
                        {item.label}
                      </Typography>
                      <Typography variant='subtitle1' sx={{ fontWeight: 600, fontSize: FONT_SIZE, color: '#000' }}>
                        {item.value || 'N/A'}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Denomination section for SELL offer type */}
        {isSellOffer && denominationList.length > 0 && (
          <Grid item xs={12}>
            <Card>
              <CardHeader
                sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
                title={<Typography variant='h6'>Denomination</Typography>}
              />
              <Divider />
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4} md={4}>
                    <Box display='flex' flexDirection='column' gap={1}>
                      {denominationList.map((d, idx) => (
                        <Typography key={idx} variant='body1' sx={{ fontSize: FONT_SIZE }}>
                          $ {d.value}
                        </Typography>
                      ))}
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={4} md={4}>
                    <Box display='flex' flexDirection='column' alignItems='center' gap={1}>
                      {denominationList.map((_, idx) => (
                        <Box key={idx} display='flex' alignItems='center' justifyContent='center' height='100%'>
                          <Typography variant='h4' sx={{ fontWeight: 700 }}>
                            ×
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={4} md={4}>
                    <Box display='flex' flexDirection='column' gap={1}>
                      {denominationList.map((d, idx) => (
                        <Typography key={idx} variant='body1' sx={{ fontSize: FONT_SIZE }}>
                          $ {d.count}
                        </Typography>
                      ))}
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        )}

        <Grid item xs={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', bgcolor: '#F3F4F6' }}
              title={<Typography variant='h6'>Summary</Typography>}
            />
            <Divider />
            <CardContent>
              <Grid container spacing={12}>
                {[
                  { label: 'Transaction Fees', value: data?.transactionFee },
                  { label: 'Delivery Fees', value: data?.deliveryFees },
                  { label: 'Profit', value: data?.transactionProfit }
                ].map((item, idx) => (
                  <Grid item xs={12} sm={4} key={idx}>
                    <Typography variant='body1' sx={{ fontSize: FONT_SIZE }}>
                      {item.label}
                    </Typography>
                    <Typography variant='subtitle1' sx={{ fontWeight: 600, fontSize: FONT_SIZE, color: '#000' }}>
                      {item.value || 'N/A'}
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

const ActionField = ({ name, label, deliveryFees, otherCost, loading, onSubmit, maxValue, disabled }) => {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { [name]: '' }
  })

  // Unified validation logic for both pickup and dropoff
  const validateField = value => {
    const num = parseFloat(value)
    const delivery = parseFloat(deliveryFees) || 0
    const other = parseFloat(otherCost) || 0
    if (isNaN(num) || num < 0) {
      return 'Must be a positive number'
    }
    if (value.match(/\.\d{3,}/)) {
      return 'Only up to 2 decimal places allowed'
    }
    // Remove upper value limit for dropoff cost
    // if (typeof maxValue === 'number' && num > maxValue && name === 'dropoffCost') {
    //   return `Maximum allowed value is ${maxValue}`
    // }
    // if (num + other > delivery) {
    //   return `${label} + ${name === 'pickupCost' ? 'Dropoff' : 'Pickup'} must not exceed Delivery Fees`
    // }
    return true
  }

  return (
    <Box display='flex' flexDirection='column'>
      <Typography variant='body2' sx={{ mb: 0.5 }}>
        {label}
      </Typography>
      <Controller
        name={name}
        control={control}
        rules={{
          required: `${label} is required`,
          pattern: {
            value: /^\d*(\.\d{0,2})?$/,
            message: 'Only numbers with up to 2 decimal places allowed'
          },
          validate: validateField
        }}
        render={({ field }) => (
          <TextField
            {...field}
            size='small'
            fullWidth
            error={!!errors[name]}
            helperText={errors[name]?.message}
            placeholder='0.00'
            inputProps={{ inputMode: 'decimal', pattern: '[0-9.]*', maxLength: 10 }}
            disabled={!!disabled}
            onInput={e => {
              let value = e.target.value.replace(/[^\d.]/g, '')
              // Prevent multiple decimal points
              if ((value.match(/\./g) || []).length > 1) {
                value = value.substring(0, value.lastIndexOf('.'))
              }
              // Limit to 2 decimal places
              if (value.includes('.')) {
                const [integer, decimal] = value.split('.')
                value = `${integer}.${decimal.slice(0, 2)}`
              }
              e.target.value = value
            }}
          />
        )}
      />
      <Chip
        sx={{ mt: 1 }}
        label={loading ? 'Processing...' : label.split(' ')[0]}
        color='primary'
        variant='outlined'
        clickable={!loading && !disabled}
        onClick={handleSubmit(onSubmit)}
        disabled={loading || !!disabled}
      />
    </Box>
  )
}

export default MarketplaceConversionDrawerStructure
