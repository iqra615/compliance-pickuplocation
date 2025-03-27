import { findFullBusinessDetailByBusinessIdAction } from '@/redux/business/action'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import { useEffect, useState } from 'react'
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
import { useDispatch } from 'react-redux'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import BusinessDirectors from './directors'
import AttachmentList from '@/views/shared/attachments/list'
import { FeatureEnums, Modules } from '@/utils/enums/enums'
import NoteComponent from '@/views/note-comments'
import RequesterTransactionHistoryBtn from '@/views/transactions/requester-history/history-btn'
import DocumentAttachmentListAndUpload from '@/views/shared/documentsV1/attachments/list'

const BusinessFullDetailPage = ({ isShowNotes = true, businessData }) => {
  const [businessDetailState, setbusinessDetailState] = useState(null)
  const [businessDocumentsState, setBusinessDocumentState] = useState(null)
  const [businesDirectorsState, setBusinessDirectorsState] = useState(null)
  const [isBusinessLoading, setIsBusinessLoading] = useState(false)
  const dispatch = useDispatch()
  const fetchBusinessDetail = businessId => {
    setIsBusinessLoading(true)
    dispatch(findFullBusinessDetailByBusinessIdAction(businessId)).then(res => {
      if (res?.payload?.status == 200) {
        setbusinessDetailState(res?.payload?.data)
        setBusinessDocumentState(res?.payload?.data?.documents)
        setBusinessDirectorsState(res?.payload?.data?.directors)
      }
      setIsBusinessLoading(false)
    })
  }
  useEffect(() => {
    if (businessData?.id) {
      fetchBusinessDetail(businessData.id)
    }
  }, [businessData])

  const businessDetails = [
    { key: 'accountNumber', label: 'Account Number', value: businessDetailState?.accountNumber },
    { key: 'title', label: 'Title', value: businessDetailState?.title },
    { key: 'registrationNumber', label: 'Registration Number', value: businessDetailState?.registrationNumber },
    { key: 'taxIdNumber', label: 'Tax ID Number', value: businessDetailState?.taxIdNumber },
    { key: 'businessSector', label: 'Business Sector', value: businessDetailState?.businessSector },
    { key: 'phoneNumber', label: 'Phone Number', value: businessDetailState?.phoneNumber },
    { key: 'website', label: 'Website', value: businessDetailState?.website },
    { key: 'email', label: 'Email', value: businessDetailState?.email },
    { key: 'city', label: 'City', value: businessDetailState?.city },
    { key: 'postalCode', label: 'Postal Code', value: businessDetailState?.postalCode },
    { key: 'province', label: 'Province', value: businessDetailState?.province },
    { key: 'address', label: 'Address', value: businessDetailState?.address }
  ]

  const getSmGridSize = key => {
    switch (key) {
      case 'email':
        return 6
      case 'address':
        return 12
      default:
        return 4
    }
  }

  if (isBusinessLoading)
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
      <div className='p-2'>
        <Grid container spacing={2}>
          {businessData?.createdBy && (
            <Grid item xs={12} sm={12}>
              <TellerDetail tellerId={businessData?.createdBy} />
            </Grid>
          )}
          <Grid item xs={12}>
            <Card>
              <CardHeader
                sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
                title={<Typography variant='h6'>Business Information</Typography>}
                action={
                  <>
                    <RequesterTransactionHistoryBtn
                      key={businessData?.id}
                      requesterId={businessData?.id}
                      title={businessDetailState?.accountNumber + ' ' + businessDetailState?.title + ' -'}
                    />
                  </>
                }
              />
              <Divider />

              <CardContent>
                <Grid container spacing={2}>
                  <Grid container item spacing={2} xs={12}>
                    {businessDetails.map((detail, index) => (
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
                  <Grid item xs={12}>
                    <Divider />
                  </Grid>
                  <Grid item xs={12}>
                    <BusinessDirectors directorsData={businessDetailState?.directors} />
                  </Grid>
                  <Grid item xs={12}>
                    <Divider />
                  </Grid>

                  {/* <AttachmentList
                    allowAddNewDocument={false}
                    onFinalFinish={() => {
                      fetchDocuments()
                    }}
                    documents={businessDocumentsState}
                    module={Modules.BUSINESS}
                    requeserId={businessDetailState?.id}
                  /> */}
                  {!isShowNotes && (
                    <Grid item xs={12} sm={12}>
                      <NoteComponent module={Modules.BUSINESS} resourceId={businessData?.id} />
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={12}>
            <DocumentAttachmentListAndUpload
              initialAttachments={businessDocumentsState}
              cardTitle='Business Document'
              id={businessDetailState?.id}
              isCardView={true}
              feature={FeatureEnums.BUSINESS}
            />
          </Grid>
          {isShowNotes && (
            <Grid item xs={12} sm={12}>
              <NoteComponent module={Modules.BUSINESS} resourceId={businessData?.id} />
            </Grid>
          )}
        </Grid>
      </div>
    </>
  )
}

export default BusinessFullDetailPage
