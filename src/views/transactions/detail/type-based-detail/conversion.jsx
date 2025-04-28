import { getConversionByIdAction } from '@/redux/transaction/action'
import { formatNumber } from '@/utils/contants/constants'
import { getComplianceStatusColor, getStatusColor } from '@/utils/helpers'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import TransactionAttachmentList from '../../attachments/attachment-list'
import NoteComponent from '@/views/note-comments'
import { Modules } from '@/utils/enums/enums'
import ReportBtn from '@/components/shared/reportbtn'

const ConversionTransactionDetailComponent = ({ transactionId }) => {
  const [isTransactionLoading, setIsTransactionLoading] = useState(false)
  const [transactionDetail, setTransactionDetail] = useState([])
  const [transactionData, setTransactionData] = useState(null)
  const dispatch = useDispatch()

  const fetchTransaction = transactionId => {
    try {
      setIsTransactionLoading(true)

      dispatch(getConversionByIdAction(transactionId)).then(res => {
        if (res?.payload?.status == 200) {
          const data = res?.payload?.data
          setTransactionData(data)
          const otherData = [
            {
              label: 'Retrieve transaction',
              value: 'Transaction found',
              color: 'green'
            },
            {
              label: 'Status',
              value: data?.status,
              color: getStatusColor(data?.status)
            },
            {
              label: 'Compliance Status',
              value: 'Approved',
              color: getComplianceStatusColor('Approved')
            },
            {
              label: 'Amount In',
              value: formatNumber(data?.baseAmount)
            },
            {
              label: 'Currency In',
              value: data?.baseCurrency
            },
            {
              label: 'Amount Out',
              value: formatNumber(data?.targetAmount)
            },
            {
              label: 'Currency Out',
              value: data?.targetCurrency
            },
            {
              label: 'Payment Method',
              value: data?.paymentMethod
            },
            {
              label: 'Source of Funds',
              value: data?.fundSource
            },
            {
              label: 'Date',
              value: data?.date
            },
            {
              label: 'Conversion Date',
              value: data?.conversionDate
            }
          ]
          setTransactionDetail(otherData)
        }
        setIsTransactionLoading(false)
      })
    } catch (e) {
    } finally {
    }
  }

  useEffect(() => {
    if (transactionId) {
      fetchTransaction(transactionId)
    }
  }, [transactionId])

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
              title={
                <Typography variant='h6' sx={{ color: 'black' }}>
                  Transaction Detail
                </Typography>
              }
              action={
                <>
                  <ReportBtn reportId={transactionId} fileName={transactionData?.reference} />
                </>
              }
            />
            <Divider />
            {isTransactionLoading ? (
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
            ) : (
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12} md={12}>
                    <div className='card mb-1 rounded-xl'>
                      <div className='card-body'>
                        <div className='grid grid-cols-3 gap-4 dark:divide-gray-700'>
                          {transactionDetail.map((stat, index) => (
                            <div className='flex items-center space-x-3 p-4' key={index}>
                              <div className='flex-grow text-left'>
                                <span className='block text-sm text-gray-500 dark:text-gray-400'>{stat.label}</span>
                                <div className='flex items-center'>
                                  <span style={{ color: stat?.color ? stat?.color : 'black', fontWeight: 'bold' }}>
                                    {stat.value || 'N/A'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Grid>
                  <Grid item xs={12} sm={12} md={12}>
                    <TransactionAttachmentList transactionId={transactionId} />
                  </Grid>
                </Grid>
              </CardContent>
            )}
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default ConversionTransactionDetailComponent
