'use client'
import { getFullBeneficiaryDetailByIdAction } from '@/redux/beneficiary/action'
import { getMinimalCustomByIdAction } from '@/redux/customer/action'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

const BeneficiaryDetailforTransaction = ({ beneficiaryId = null }) => {
  const [beneficiaryData, setBeneficiaryData] = useState([])
  const [isBeneficiaryLoading, setIsBeneficiaryLoading] = useState(false)
  const [beneficiaryDetail, setBeneficiaryDetail] = useState(null)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchData = async () => {
      setIsBeneficiaryLoading(true)
      const res = await dispatch(getFullBeneficiaryDetailByIdAction(beneficiaryId))

      if (res?.payload?.status == 200) {
        const data = res?.payload?.data
        setBeneficiaryDetail(data)
        const { name = '', middleName = '', lastName = '', contactNumber = '' } = data
        const basicDetailFormating = [
          {
            label: 'Name',
            value: name
          },

          {
            label: 'Contact Number',
            value: contactNumber
          }
        ]
        setBeneficiaryData(basicDetailFormating)
      }
      setIsBeneficiaryLoading(false)
    }

    if (beneficiaryId) {
      fetchData()
    }
  }, [beneficiaryId, dispatch])
  return (
    <>
      <Card>
        <CardHeader
          sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
          title={
            <Typography variant='h6' sx={{ color: 'black' }}>
              Beneficiary Detail
            </Typography>
          }
          action={
            <>
              <AMLReportBtn requesterId={beneficiaryId} fileName={beneficiaryDetail?.name} />
            </>
          }
        />
        <Divider />
        {isBeneficiaryLoading && (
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
              {beneficiaryData.map((stat, index) => (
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

export default BeneficiaryDetailforTransaction
