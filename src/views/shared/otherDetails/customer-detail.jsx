'use client'

import { getMinimalCustomByIdAction } from '@/redux/customer/action'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

const CustomerDetailForTransaction = ({ customerId = null }) => {
  const [customerData, setCustomerData] = useState([])
  const [isCustomerLoading, setIsCustomerLoading] = useState(false)
  const [customerDetail, setCustomerDetail] = useState(null)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchData = async () => {
      setIsCustomerLoading(true)
      const res = await dispatch(getMinimalCustomByIdAction(customerId))

      if (res?.payload?.status == 200) {
        const data = res?.payload?.data
        setCustomerDetail(data)
        const { accountNumber = '', firstName = '', middleName = '', lastName = '', contactNumber = '' } = data
        const basicDetailFormating = [
          {
            label: 'Account Number',
            value: accountNumber
          },
          {
            label: 'First Name',
            value: firstName
          },

          {
            label: 'Last Name',
            value: lastName
          },
          {
            label: 'Contact Number',
            value: contactNumber
          }
        ]
        setCustomerData(basicDetailFormating)
      }
      setIsCustomerLoading(false)
    }

    if (customerId) {
      fetchData()
    }
  }, [customerId, dispatch])
  return (
    <>
      <Card>
        <CardHeader
          sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
          title={
            <Typography variant='h6' sx={{ color: 'black' }}>
              Customer Detail
            </Typography>
          }
          action={
            <>
              <AMLReportBtn
                requesterId={customerId}
                fileName={customerDetail?.accountNumber + '_' + customerDetail?.firstName}
              />
            </>
          }
        />
        <Divider />
        {isCustomerLoading && (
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
              {customerData.map((stat, index) => (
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

export default CustomerDetailForTransaction
