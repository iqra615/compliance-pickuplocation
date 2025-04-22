import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  Divider,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import AllReceiptFormat from '@/views/shared/receipt-format'

import CustomerDetailForTransaction from '@/views/shared/otherDetails/customer-detail'
import BusinessDetailforTransaction from '@/views/shared/otherDetails/business-detail'
import BeneficiaryDetailforTransaction from '@/views/shared/otherDetails/beneficiary-detail'
import TransactionAttachmentList from '../../attachments/attachment-list'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import { Modules, TransactionTypeEnum } from '@/utils/enums/enums'
import SendMoneyTransactionDetail from '../type-based-detail/send-meney'
import ReceiveMoneyTransactionDetail from '../type-based-detail/receive-money'
import ConversionTransactionDetailComponent from '../type-based-detail/conversion'
import IncomingFundsTransactionDetailComponent from '../type-based-detail/incoming-funds'
import WithdrawFundsTransactionDetailComponent from '../type-based-detail/withdraw-funds'
import CustomerAllInformationDetail from '@/views/customer/detail/drawer/customer-full-detail'
import BusinessFullDetailPage from '@/views/business/detail/pages'
import BeneficiaryAllInformation from '@/views/beneficiary/detail/drawer/beneficiary-full-detail'
import NoteComponent from '@/views/note-comments'

const AllTransactionSummary = ({ data }) => {
  const dispatch = useDispatch()
  const [isTransactionLoading, setIsTransactionLoading] = useState(true)
  const [transactionSummaryData, setTransactionSummaryData] = useState(null)

  const [otherData, setOtherData] = useState([
    {
      label: 'OM Transaction ID',
      value: ''
    },
    {
      label: 'Curreny',
      value: ''
    },
    {
      label: 'Amount',
      value: ''
    },
    {
      label: 'Source of funds',
      value: ''
    }
  ])
  const [statusData, setStatusData] = useState([
    {
      lable: 'Retrieve transaction',
      value: 'Transaction found',
      color: 'green'
    },
    {
      lable: 'Status',
      value: ''
    },
    {
      lable: 'Compliance Status',
      value: ''
    }
  ])

  useEffect(() => {
    if (data) {
      const statusNewData = [
        {
          lable: 'Retrieve transaction',
          value: 'Transaction found',
          color: 'green'
        },
        {
          lable: 'Status',
          value: data?.status
        },
        {
          lable: 'Compliance Status',
          value: data?.complianceStatus
        }
      ]
      const otherData = [
        {
          label: 'OM Transaction ID',
          value: data?.reference
        },
        {
          label: 'Receiver Amount',
          value: data?.amount
        },
        {
          label: 'Currency',
          value: data?.currency
        }
      ]

      setOtherData(otherData)
      setStatusData(statusNewData)
      setIsTransactionLoading(false)
    }
  }, [data])

  if (isTransactionLoading)
    return (
      <Grid
        item
        xs={12}
        md={12}
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}
      >
        <CircularProgress size={24} color='inherit' />
      </Grid>
    )
  return (
    <>
      <Grid container spacing={2} className='p-3'>
        {/* <Grid item xs={12} sm={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
              title={
                <Typography variant='h6' sx={{ color: 'black' }}>
                  Transaction Detail
                </Typography>
              }
            />
            <Divider />
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12}>
                  <div className='card mb-1 rounded-xl'>
                    <div className='card-body'>
                      <div className='grid grid-cols-3 gap-4 dark:divide-gray-700'>
                        {statusData.map((stat, index) => (
                          <div className='flex items-center space-x-3 p-4' key={index}>
                            <div className='flex-grow text-left'>
                              <span className='block text-sm text-gray-500 dark:text-gray-400'>{stat.lable}</span>
                              <div className='flex items-center'>
                                <span style={{ color: stat?.color ? stat?.color : '#FFA500', fontWeight: 'bold' }}>
                                  {stat.value}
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
                  <div className='card mb-1 rounded-xl'>
                    <div className='card-body'>
                      <div className='grid grid-cols-3 gap-4 dark:divide-gray-700'>
                        {otherData.map((stat, index) => (
                          <div className='flex items-center space-x-3 p-4' key={index}>
                            <div className='flex-grow text-left'>
                              <span className='block text-sm text-gray-500 dark:text-gray-400'>{stat.label}</span>
                              <div className='flex items-center'>
                                <span style={{ color: 'black', fontWeight: 'bold' }}>{stat.value}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid> */}
        {(data?.type == TransactionTypeEnum.SEND_BANK_TRANSFER ||
          data?.type == TransactionTypeEnum.SEND_CASH_PICKUP ||
          data?.type == TransactionTypeEnum.SEND_MOBILE_PICKUP) && (
          <Grid item xs={12} sm={12}>
            <SendMoneyTransactionDetail transactionId={data.id} />
          </Grid>
        )}
        {data?.type == TransactionTypeEnum.RECEIVE_CASH && (
          <Grid item xs={12} sm={12}>
            <ReceiveMoneyTransactionDetail transactionId={data.id} />
          </Grid>
        )}
        {data?.type == TransactionTypeEnum.CONVERSION && (
          <ConversionTransactionDetailComponent transactionId={data.id} />
        )}
        {data?.type == TransactionTypeEnum.TOP_UP_PAYMENT && (
          <IncomingFundsTransactionDetailComponent transactionId={data.id} />
        )}
        {data?.type == TransactionTypeEnum.WITHDRAW_PAYMENT && (
          <WithdrawFundsTransactionDetailComponent transactionId={data.id} />
        )}
        <Grid item xs={12} sm={12}>
          <NoteComponent module={Modules.TRANSACTION} resourceId={data.id} />
        </Grid>
        {data?.createdBy && (
          <Grid item xs={12} sm={12}>
            <TellerDetail tellerId={data?.createdBy} />
          </Grid>
        )}
        {data?.customerId && (
          <Grid item xs={12} sm={12}>
            <CustomerAllInformationDetail isShowNotes={false} customerId={data.customerId} />
          </Grid>
        )}

        {data?.businessId && (
          <Grid item xs={12} sm={12}>
            <BusinessFullDetailPage isShowNotes={false} businessData={{ id: data.businessId }} />
          </Grid>
        )}
        {data?.beneficiaryId && (
          <Grid item xs={12} sm={12}>
            <BeneficiaryAllInformation
              isShowNotes={false}
              type={data.beneficiaryType}
              beneficiaryId={data.beneficiaryId}
            />
          </Grid>
        )}
        {/* <Grid
          item
          xs={12}
          sm={12}
          sx={{
            paddingLeft: '5px'
          }}
        >
          <TransactionAttachmentList transactionId={data?.id} />
        </Grid> */}
        {/* <Grid item xs={12} sm={12}>
          <Grid container spacing={2} className='mt-3'>
            <AllReceiptFormat transactionId={data?.id} />
          </Grid>
        </Grid> */}
      </Grid>
    </>
  )
}

export default AllTransactionSummary
