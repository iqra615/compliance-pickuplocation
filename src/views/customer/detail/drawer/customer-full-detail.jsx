'use client'
import React, { useEffect, useState } from 'react'
import {
  Grid,
  TextField,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Modal,
  Chip,
  CircularProgress,
  Box,
  CardHeader,
  Divider
} from '@mui/material'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'
import { getCustomerAttachmentsAction, getFullCustomerByIdAction } from '@/redux/customer/action'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import AttachmentUploadModal from '@/views/shared/attachments/modal'
import { FeatureEnums, Modules } from '@/utils/enums/enums'
import AttachmentList from '@/views/shared/attachments/list'
import AMLReportBtn from '../../ui/aml-report-btn'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import RequesterTransactionHistoryBtn from '@/views/transactions/requester-history/history-btn'
import NoteComponent from '@/views/note-comments'
import AmlReportTableWrapper from '@/views/shared/aml/table'
import CustomerDetailDocumentReportBtn from '../../ui/customer-detail-pdf-btn'
const CustomerAllInformationDetail = ({ isShowNotes = true, createdBy = null, customerId }) => {
  const dispatch = useDispatch()
  const [isCustomerLoading, setIsCustomerLoading] = useState(false)
  const [customerData, setCustomerData] = useState({})

  const [attachment, setAttachments] = useState([])

  const fetchDocuments = async () => {
    const res = await dispatch(getCustomerAttachmentsAction(customerId))
    if (res?.payload?.status === 200) {
      setAttachments(res?.payload?.data || [])
    }
  }
  const fetchCustomerData = async customerId => {
    try {
      setIsCustomerLoading(true)
      const res = await dispatch(getFullCustomerByIdAction(customerId))
      if (res.payload.status === 200) {
        setCustomerData(res?.payload?.data)
        setAttachments(res?.payload?.data?.documents || [])
      }
      setIsCustomerLoading(false)
    } catch (e) {}
  }

  useEffect(() => {
    if (customerId) {
      fetchCustomerData(customerId)
    }
  }, [customerId])
  console.log(customerId, 'sfsd')

  const customerDetails = [
    { key: 'status', label: 'Compliance Status', value: customerData?.status },
    // { key: 'date', label: 'Date', value: customerData?.date },

    { key: 'firstName', label: 'First Name', value: customerData?.firstName },
    { key: 'lastName', label: 'Last Name', value: customerData?.lastName },
    { key: 'express', label: 'Type', value: customerData?.express ? 'Express Customer' : 'Full Customer' },
    { key: 'dateOfBirth', label: 'Date of Birth', value: customerData?.dateOfBirth },
    { key: 'placeOfBirth', label: 'Place of Birth', value: customerData?.placeOfBirth },
    { key: 'gender', label: 'Gender', value: customerData?.gender },

    { key: 'nationality', label: 'Nationality', value: customerData?.nationality },
    { key: 'contactNo', label: 'Contact Number', value: customerData?.contactNumber },
    { key: 'email', label: 'Email', value: customerData?.email },
    { key: 'postalCode', label: 'Postal Code', value: customerData?.postalCode },
    { key: 'occupation', label: 'Occupation', value: customerData?.occupation },
    { key: 'occupationDetail', label: 'Occupation Details', value: customerData?.occupationDetails },
    { key: 'address', label: 'Address', value: customerData?.address }
  ]

  const idDocumentDetails = customerData?.idDocument
    ? [
        { key: 'idDocType', label: 'ID Document Type', value: customerData?.idDocument?.type },
        { key: 'idOocNum', label: 'ID Document Number', value: customerData?.idDocument?.idNumber },
        { key: 'placeOfBirth', label: 'Place of Issue', value: customerData?.idDocument?.placeIssue },
        { key: 'issueDate', label: 'Issue Date', value: customerData?.idDocument?.issueDate },
        { key: 'expiryDate', label: 'Expiry Date', value: customerData?.idDocument?.expiryDate }
      ]
    : []

  const getSmGridSize = key => {
    switch (key) {
      case 'email':
        return 6
      case 'address':
        return 12
      case 'idDocType':
        return 6
      default:
        return 4
    }
  }
  if (isCustomerLoading)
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
  if (!customerData) return <></>

  return (
    <>
      <div className='p-2'>
        <Grid container spacing={2}>
          {createdBy && (
            <Grid item xs={12} sm={12}>
              <TellerDetail tellerId={createdBy} />
            </Grid>
          )}
          <Grid item xs={12}>
            <Card>
              <CardHeader
                sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
                title={<Typography variant='h6'>Customer Information</Typography>}
                action={
                  <>
                    <div className='flex gap-2'>
                      <RequesterTransactionHistoryBtn
                        key={customerId}
                        requesterId={customerId}
                        title={customerData?.firstName + ' -'}
                      />
                      <CustomerDetailDocumentReportBtn requesterId={customerId} fileName={customerData?.firstName} />
                    </div>
                  </>
                }
              />
              <Divider />

              <CardContent>
                <Grid container spacing={2}>
                  <Grid container item spacing={2} xs={12}>
                    {customerDetails.map((detail, index) => (
                      <Grid item xs={12} sm={getSmGridSize(detail.key)} md={getSmGridSize(detail.key)} key={index}>
                        <div className='card mb-1 rounded-xl'>
                          <div className='card-body'>
                            <div className='flex items-center space-x-3 p-2'>
                              <div className='flex-grow text-left'>
                                <span className='block text-sm text-gray-500 dark:text-gray-400'>{detail.label}</span>
                                <div className='flex items-center'>
                                  <span
                                    style={{
                                      color: detail?.color ? detail?.color : 'black',
                                      fontWeight: 'bold'
                                    }}
                                  >
                                    {detail.value || 'N/A'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Grid>
                    ))}
                  </Grid>

                  {idDocumentDetails.length > 0 && (
                    <>
                      <Grid container item spacing={2} xs={12}>
                        {idDocumentDetails.map((detail, index) => (
                          <Grid item xs={12} sm={getSmGridSize(detail.key)} md={getSmGridSize(detail.key)} key={index}>
                            <div className='card mb-1 rounded-xl'>
                              <div className='card-body'>
                                <div className='flex items-center space-x-3 p-2'>
                                  <div className='flex-grow text-left'>
                                    <span className='block text-sm text-gray-500 dark:text-gray-400'>
                                      {detail.label}
                                    </span>
                                    <div className='flex items-center'>
                                      <span
                                        style={{
                                          color: detail?.color ? detail?.color : 'black',
                                          fontWeight: 'bold'
                                        }}
                                      >
                                        {detail.value || 'N/A'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  )}
                  {idDocumentDetails.length > 0 && (
                    <Grid item xs={12}>
                      <Typography variant='h6' gutterBottom>
                        ID Documents
                      </Typography>
                      <div
                        className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                        style={{ width: '100%', cursor: 'pointer' }} // Ensures full width
                        onClick={() => window.open(document.link, '_blank')}
                      >
                        <div>
                          <AttachmentIcon width={'25px'} height={'25px'} />
                        </div>
                        <div className='flex justify-between items-center gap-4 is-full w-full'>
                          <Typography className='font-medium' color='text.primary'>
                            {customerData?.idDocument?.type}
                          </Typography>
                          <div>
                            <Chip
                              label={`View`}
                              color={'primary'}
                              size='small'
                              onClick={() => window.open(customerData?.idDocument?.link, '_blank')}
                            />
                          </div>
                        </div>
                      </div>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Divider />
                  </Grid>
                  <AttachmentList
                    onFinalFinish={() => {
                      fetchDocuments()
                    }}
                    documents={attachment}
                    module={Modules.CUSTOMER}
                    requeserId={customerId}
                  />
                  {!isShowNotes && (
                    <Grid item xs={12} sm={12}>
                      <NoteComponent module={Modules.CUSTOMER} resourceId={customerId} />
                    </Grid>
                  )}
                  <Grid className='mt-3' sm={12} md={12} xs={12}>
                    <AmlReportTableWrapper
                      fileName={customerData?.firstName}
                      featureId={FeatureEnums.CUSTOMER}
                      requesterId={customerId}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          {isShowNotes && (
            <Grid item xs={12} sm={12}>
              <NoteComponent module={Modules.CUSTOMER} resourceId={customerId} />
            </Grid>
          )}
        </Grid>
      </div>
    </>
  )
}

export default CustomerAllInformationDetail
