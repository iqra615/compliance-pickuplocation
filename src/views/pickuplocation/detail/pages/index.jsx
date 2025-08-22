'use client'

import { useEffect, useState } from 'react'
import {
  Grid,
  Typography,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  CardHeader
} from '@mui/material'
import { useDispatch } from 'react-redux'

import { findPickupLocationFullDetailByIdAction } from '@/redux/pickuplocation/action';

import NoteComponent from '@/views/note-comments'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import { Modules } from '@/utils/enums/enums'

const PickupLocationFullDetailPage = ({ locationData }) => {
  const [pickupDetailState, setPickupDetailState] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const dispatch = useDispatch()

  const fetchPickupDetails = id => {
    setIsLoading(true)
    dispatch(findPickupLocationFullDetailByIdAction(id)).then(res => {
      if (res?.payload?.status === 200) {
        setPickupDetailState(res?.payload?.data)
      }
      setIsLoading(false)
    })
  }

  useEffect(() => {
    if (locationData?.id) {
      fetchPickupDetails(locationData.id)
    }
  }, [locationData])

  const pickupDetails = [
    { key: 'payer', label: 'Payer', value: pickupDetailState?.payer },
    { key: 'country', label: 'Country', value: pickupDetailState?.country },
    { key: 'city', label: 'City', value: pickupDetailState?.city },
    { key: 'locationName', label: 'Location Name', value: pickupDetailState?.locationName },
    { key: 'address', label: 'Address', value: pickupDetailState?.address },
    { key: 'status', label: 'Status', value: pickupDetailState?.status },
    { key: 'createdAt', label: 'Created At', value: pickupDetailState?.createdAt }
  ]

  const getSmGridSize = key => {
    switch (key) {
      case 'address':
        return 12
      default:
        return 4
    }
  }

  if (isLoading)
    return (
      <Grid item xs={12} md={12} className='flex justify-center items-center min-h-[200px]'>
        <CircularProgress size={24} color='inherit' />
      </Grid>
    )

  return (
    <div className='p-2'>
      <Grid container spacing={2}>
        {pickupDetailState?.createdBy && (
          <Grid item xs={12}>
            <TellerDetail tellerId={pickupDetailState?.createdBy} />
          </Grid>
        )}

        <Grid item xs={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
              title={<Typography variant='h6'>Pickup Location Info</Typography>}
            />
            <Divider />
            <CardContent>
              <Grid container spacing={2}>
                {pickupDetails.map((detail, idx) => (
                  <Grid item xs={12} sm={getSmGridSize(detail.key)} key={idx}>
                    <div className='bg-white border rounded-md p-3 shadow-sm'>
                      <span className='block text-sm text-gray-500'>{detail.label}</span>
                      <Typography variant='body1' fontWeight='bold'>
                        {detail.value || 'N/A'}
                      </Typography>
                    </div>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <NoteComponent module={Modules.PICKUP_LOCATION} resourceId={pickupDetailState?.id} />
        </Grid>
      </Grid>
    </div>
  )
}

export default PickupLocationFullDetailPage
