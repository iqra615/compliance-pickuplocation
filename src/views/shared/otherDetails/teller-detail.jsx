'use client'
import { getFullBeneficiaryDetailByIdAction } from '@/redux/beneficiary/action'
import { getMinimalCustomByIdAction } from '@/redux/customer/action'
import { getBasicTellerDetailAction, getFullTellerDetailAction } from '@/redux/teller/action'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

const TellerDetail = ({ tellerId = null }) => {
  const [tellerData, setTellerData] = useState([])
  const [isTellerLoading, setIsTellerLoading] = useState(false)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchData = async () => {
      setIsTellerLoading(true)
      const res = await dispatch(getBasicTellerDetailAction(tellerId))

      if (res?.payload?.status == 200) {
        const data = res?.payload?.data
        const { title = '', middleName = '', lastName = '', contactNumber = '' } = data
        const basicDetailFormating = [
          {
            label: 'Name',
            value: data.title
          },
          {
            label: 'Contact Number',
            value: data.contactNumber
          },
          {
            label: 'Currency',
            value: data.currency
          },
          {
            label: 'Country',
            value: data.countryTitle
          },
          {
            label: 'Account Number',
            value: data.accountNumber
          },
          {
            label: 'Address',
            value: data.address
          },
          {
            label: 'Teller Type',
            value: data.tellerType
          }
        ]
        setTellerData(basicDetailFormating)
      }
      setIsTellerLoading(false)
    }

    if (tellerId) {
      fetchData()
    }
  }, [tellerId, dispatch])
  return (
    <>
      <Card>
        <CardHeader
          sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
          title={
            <Typography variant='h6' sx={{ color: 'black' }}>
              Teller Detail
            </Typography>
          }
        />
        <Divider />
        {isTellerLoading && (
          <CardContent>
            <Grid container spacing={2}>
              <Grid
                item
                xs={12}
                md={12}
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}
              >
                <CircularProgress size={24} color='inherit' />
              </Grid>
            </Grid>{' '}
          </CardContent>
        )}
        <CardContent>
          <Grid container spacing={2}>
            <Grid container item spacing={2} xs={12}>
              {tellerData.map((stat, index) => (
                <Grid item xs={12} sm={4} md={4} key={index}>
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

export default TellerDetail
