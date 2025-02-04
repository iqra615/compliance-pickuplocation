'use client'
import { Box, Button, CircularProgress, Grid, Typography } from '@mui/material'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import ReceiptFormatPdfBtn from './pdfBtn'

const AllReceiptFormat = ({
  feature = null,
  isPdf = true,
  beneficiaryId = null,
  isSms = true,
  requesterId = null,
  requesterModule = null,
  transactionId = null,
  isPdfView = false
}) => {
  const dispatch = useDispatch()
  const [btnsLoaderState, setBtnsLoaderState] = useState({
    isPdf: false
  })

  const onFinalSubmitSms = () => {}
  return (
    <>
      <Grid item xs={12} sm={12}>
        <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
          <Typography variant='h5' sx={{ textAlign: 'left' }}>
            Receipt format
          </Typography>
        </Box>
      </Grid>
      {isPdf && (
        <Grid item xs={12} sm={6} md={2.5}>
          <ReceiptFormatPdfBtn
            requesterModule={requesterModule}
            requesterId={requesterId}
            beneficiaryId={beneficiaryId}
            transactionId={transactionId}
            feature={feature}
            isPdfView={isPdfView}
          />
        </Grid>
      )}
    </>
  )
}

export default AllReceiptFormat
