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
  Box
} from '@mui/material'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'
import { getFullCustomerByIdAction } from '@/redux/customer/action'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import AttachmentUploadModal from '@/views/shared/attachments/modal'
import { Modules } from '@/utils/enums/enums'
const CustomerAllInformationDetail = ({ customerId }) => {
  const dispatch = useDispatch()
  const [isCustomerLoading, setIsCustomerLoading] = useState(false)
  const [customerData, setCustomerData] = useState({})

  const [uploadDocument, setUploadDocument] = useState({
    isUpload: false,
    customerId: null
  })

  const onAddDocumentsClicked = id => {
    console.log('here', id)
    setUploadDocument({
      customerId: id,
      isUpload: true
    })
  }

  const fetchCustomerData = async customerId => {
    try {
      setIsCustomerLoading(true)
      const res = await dispatch(getFullCustomerByIdAction(customerId))
      if (res.payload.status === 200) {
        setCustomerData({
          ...res.payload
        })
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
        {/* Personal Information */}
        <Grid container spacing={2} className='mt-4'>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='First Name'
              value={customerData?.firstName || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Last Name'
              value={customerData?.lastName || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} className='mt-4'>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Date of Birth'
              value={customerData?.dateOfBirth || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Place of Birth'
              value={customerData?.placeOfBirth || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} className='mt-4'>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Gender'
              value={customerData?.gender || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Nationality'
              value={customerData?.nationality || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>

        {/* Contact Information */}
        <Grid container spacing={2} className='mt-4'>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Email'
              value={customerData?.email || 'Not Available'}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Contact Number'
              value={customerData?.contactNumber || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} className='mt-4'>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Address'
              value={customerData?.address || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Postal Code'
              value={customerData?.postalCode || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>

        {/* Occupation Information */}
        <Grid container spacing={2} className='mt-4'>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Occupation'
              value={customerData?.occupation || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size='small'
              fullWidth
              label='Occupation Details'
              value={customerData?.occupationDetails || ''}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>

        {!customerData?.express && (
          <>
            <Grid container spacing={2} className='mt-4'>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  fullWidth
                  label='ID Document Type'
                  value={customerData?.idDocument?.type || ''}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>

            {/* ID Document Information */}
            <Grid container spacing={2} className='mt-4'>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  fullWidth
                  label='ID Document Number'
                  value={customerData?.idDocument?.idNumber || ''}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  fullWidth
                  label='Place of Issue'
                  value={customerData?.idDocument?.placeIssue || ''}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={2} className='mt-4'>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  fullWidth
                  label='Issue Date'
                  value={customerData?.idDocument?.issueDate || ''}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  fullWidth
                  label='Expiry Date'
                  value={customerData?.idDocument?.expiryDate || ''}
                  InputProps={{ readOnly: true }}
                />
              </Grid>

              <Grid container spacing={2} className='mt-4'>
                <Grid item xs={12}>
                  <Typography variant='h6' gutterBottom>
                    ID Document
                  </Typography>
                  <div
                    className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                    style={{ width: '100%' }} // Ensures full width
                  >
                    <div>
                      <AttachmentIcon width={'25px'} height={'25px'} />
                    </div>
                    <div className='flex justify-between items-center gap-4 is-full w-full'>
                      {' '}
                      {/* Full width for content */}
                      <Typography className='font-medium' color='text.primary'>
                        {customerData?.idDocument?.type}
                      </Typography>
                      <Chip
                        label={`View Document`}
                        variant='tonal'
                        size='small'
                        onClick={() => window.open(customerData?.idDocument?.link, '_blank')}
                      />
                    </div>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </>
        )}

        <Grid item xs={12}>
          <Grid container spacing={2} className='mt-4'>
            {customerData?.documents?.length == 0 && (
              <Grid item xs={12}>
                <Grid container spacing={2} mt={5}>
                  <Grid xs={12}>
                    <div
                      className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                      style={{ width: '100%' }} // Ensures full width
                    >
                      <div className='flex justify-between items-center gap-4 is-full w-full'>
                        <Typography className='font-medium' color='text.primary'>
                          Documents Not Available
                        </Typography>
                        <Button
                          onClick={() => {
                            onAddDocumentsClicked(customerData.id)
                          }}
                          variant='contained'
                          size='small'
                          sx={{
                            height: '25px',
                            borderRadius: '8px'
                          }}
                        >
                          Add Documents
                        </Button>
                      </div>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
            )}
            <Grid container spacing={2}>
              {customerData?.documents?.length != 0 && (
                <Grid item xs={12}>
                  <Box display='flex' justifyContent='space-between' alignItems='center'>
                    <Typography variant='h6' gutterBottom>
                      Documents
                    </Typography>
                    <Button
                      onClick={() => {
                        onAddDocumentsClicked(customerData.id)
                      }}
                      variant='contained'
                      size='small'
                      sx={{
                        height: '25px', // Adjust height as needed
                        borderRadius: '8px' // Set the desired border radius
                      }}
                    >
                      Add More Documents
                    </Button>
                  </Box>
                </Grid>
              )}

              <Grid item xs={12}>
                {customerData?.documents?.map((document, i) => (
                  <div
                    key={i}
                    className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                    style={{ width: '100%' }} // Ensures full width
                  >
                    <div>
                      <AttachmentIcon width={'25px'} height={'25px'} />
                    </div>
                    <div className='flex justify-between items-center gap-4 is-full w-full'>
                      <Typography className='font-medium' color='text.primary'>
                        {document.type}
                      </Typography>
                      <div>
                        <Chip
                          label={`View`}
                          color={'primary'}
                          size='small'
                          onClick={() => window.open(document.link, '_blank')}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </div>
      {uploadDocument.isUpload && uploadDocument.customerId && (
        <AttachmentUploadModal
          id={uploadDocument.customerId}
          open={uploadDocument.isUpload}
          module={Modules.CUSTOMER}
          title='Upload Documents'
          onFinish={hasSubmited => {
            if (hasSubmited) {
              fetchCustomerData(uploadDocument.customerId)
            }
            setUploadDocument({
              isUpload: false,
              customerId: null
            })
          }}
        />
      )}
    </>
  )
}

export default CustomerAllInformationDetail
