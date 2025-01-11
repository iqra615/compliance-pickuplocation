'use client'
import React, { useEffect, useState } from 'react'
import { Grid, TextField, Typography, Divider, Button, Box, CircularProgress, Chip } from '@mui/material'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'

import { useDispatch } from 'react-redux'
import { getFullBeneficiaryDetailByIdAction } from '@/redux/beneficiary/action'

const BeneficiaryAllInformation = ({ beneficiaryId }) => {
  const [loadingDocumentId, setLoadingDocumentId] = useState(null)
  const [isBeneficiaryLoading, setIsBeneficiaryLoading] = useState(false)
  const [data, setData] = useState([])
  const dispatch = useDispatch()
  const onDeleteDocument = id => {
    setLoadingDocumentId(id)
    handleDeleteDocumentById(id)
  }

  const handleDeleteDocumentById = id => {}

  const fetchBeneficiaryData = async () => {
    try {
      setIsBeneficiaryLoading(true)
      const res = await dispatch(getFullBeneficiaryDetailByIdAction(beneficiaryId))
      if (res.payload.status === 200) {
        setData({
          ...res?.payload?.data
        })
      }
      setIsBeneficiaryLoading(false)
    } catch (e) {}
  }

  useEffect(() => {
    if (beneficiaryId) {
      fetchBeneficiaryData()
    }
  }, [beneficiaryId])

  if (isBeneficiaryLoading)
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
  if (!data) return <></>

  return (
    <div className='p-2'>
      {/* Beneficiary Information */}
      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Beneficiary Type'
            value={data?.type || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Compliance Status'
            value={data?.complianceStatus || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12} sm={6}>
          <TextField size='small' fullWidth label='Name' value={data?.name || ''} InputProps={{ readOnly: true }} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Nickname'
            value={data?.nickName || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Name (Local)'
            value={data?.nameLocal || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Country'
            value={data?.country || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Currency'
            value={data?.currency || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Nationality'
            value={data?.nationality || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Relationship'
            value={data?.relationship || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            size='small'
            fullWidth
            label='Contact Number'
            value={data?.contactNumber || ''}
            InputProps={{ readOnly: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12} sm={6}>
          <TextField size='small' fullWidth label='Date' value={data?.date || ''} InputProps={{ readOnly: true }} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField size='small' fullWidth label='Status' value={data?.status || ''} InputProps={{ readOnly: true }} />
        </Grid>
      </Grid>

      <Grid container spacing={2} className='mt-4'>
        <Grid item xs={12}>
          <Divider />
        </Grid>
      </Grid>

      {/* <Grid item xs={12}>
        <Grid container spacing={2} className='mt-4'>
          {data?.document?.length == 0 && (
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
                          onAddDocumentsClicked(data.id)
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
            {data?.document?.length != 0 && (
              <Grid item xs={12}>
                <Box display='flex' justifyContent='space-between' alignItems='center'>
                  <Typography variant='h6' gutterBottom>
                    Documents
                  </Typography>
                  <Button
                    onClick={() => {
                      // onAddDocumentsClicked(data.id)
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
              {data.document?.map((document, i) => (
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
                      <Chip
                        disabled={true}
                        className='ml-2'
                        label={
                          loadingDocumentId === document.id ? <CircularProgress size={15} color='inherit' /> : `Delete`
                        }
                        color={'secondary'}
                        size='small'
                        // onClick={() => onDeleteDocument(document.id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Grid> */}
    </div>
  )
}

export default BeneficiaryAllInformation
