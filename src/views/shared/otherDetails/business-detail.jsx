'use client'
import { findMinimalBusinessDetailByBusinessIdAction } from '@/redux/business/action'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

const BusinessDetailforTransaction = ({ businessId = null }) => {
  const [businessData, setBusinessData] = useState([])
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchData = async () => {
      const res = await dispatch(findMinimalBusinessDetailByBusinessIdAction(businessId))

      if (res?.payload?.status == 200) {
        const data = res?.payload?.data
        const { accountNumber = '', title = '', phoneNumber = '' } = data
        const basicDetailFormating = [
          {
            label: 'Account Number',
            value: accountNumber
          },
          {
            label: 'Title',
            value: title
          },
          {
            label: 'Phone Number',
            value: phoneNumber
          }
        ]
        setBusinessData(basicDetailFormating)
      }
    }

    if (businessId) {
      fetchData()
    }
  }, [businessId, dispatch])
  return (
    <>
      <Card>
        <CardHeader
          sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
          title={
            <Typography variant='h6' sx={{ color: 'black' }}>
              Business Detail
            </Typography>
          }
        />
        <Divider />
        <CardContent>
          <Grid container spacing={2}>
            <Grid container item spacing={2} xs={12}>
              {businessData.map((stat, index) => (
                <Grid item xs={12} sm={3} md={3} key={index}>
                  <div className='card mb-1 rounded-xl'>
                    <div className='card-body'>
                      <div className='flex items-center space-x-3 p-4'>
                        <div className='flex-grow text-left'>
                          <span className='block text-sm text-gray-500 dark:text-gray-400'>{stat.label}</span>
                          <div className='flex items-center'>
                            <span style={{ color: stat?.color ? stat?.color : 'black', fontWeight: 'bold' }}>
                              {stat.value}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default BusinessDetailforTransaction
