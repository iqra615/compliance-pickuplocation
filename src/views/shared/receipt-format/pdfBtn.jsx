import { Button, CircularProgress } from '@mui/material'

import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { getReportByIdAction } from '@/redux/transaction/action'

const ReceiptFormatPdfBtn = ({
  feature = null,
  beneficiaryId = null,
  requesterId = null,
  requesterModule = null,
  transactionId = null,
  onFinalSubmitPdf = () => {},
  isPdfView = false
}) => {
  const dispatch = useDispatch()
  const [isPdfShow, setIspdfShow] = useState(false)
  const [isPdfDownload, setIsPdfDownload] = useState(false)

  const handlePdfBtnClick = () => {
    if (isPdfView) {
      setIspdfShow(true)
    } else {
      setIsPdfDownload(true)
      dispatch(getReportByIdAction(transactionId)).then(res => {
        if (res?.payload?.status == 200) {
          const pdfData = res?.payload?.data

          // Check if the backend is returning a Blob directly
          if (pdfData instanceof Blob) {
            // Directly use the Blob to create a download link
            const link = document.createElement('a')
            link.href = URL.createObjectURL(pdfData) // Create an object URL for the Blob
            link.download = 'report.pdf' // The desired filename for the PDF
            link.click() // Trigger the download
          } else {
            console.error('Unexpected response format: not a Blob')
            // Handle the error appropriately, maybe notify the user
          }
          setIsPdfDownload(false) // Reset download state
        }
        setIsPdfDownload(false)
      })
    }
  }

  return (
    <>
      <Button
        disabled={isPdfDownload}
        onClick={handlePdfBtnClick}
        // startIcon={<DownloadIcon width='20px' />}
        size='small'
        variant='contained'
        fullWidth
      >
        {isPdfDownload ? <CircularProgress size={15} color='inherit' /> : 'PDF'}
      </Button>
    </>
  )
}

export default ReceiptFormatPdfBtn
