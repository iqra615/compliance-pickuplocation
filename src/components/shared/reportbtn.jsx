'use client'
import { Button, CircularProgress } from '@mui/material'
import DownloadIcon from '@assets/icons/svgs/download.svg'
import { getReportByIdAction } from '@/redux/transaction/action'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

const ReportBtn = ({ fileName = '', reportId = null }) => {
  const [isPdfDownload, setIsPdfDownload] = useState(false)

  const dispatch = useDispatch()
  const handlePdfBtnClick = () => {
    setIsPdfDownload(true)
    dispatch(getReportByIdAction(reportId)).then(res => {
      if (res?.payload?.status == 200) {
        const pdfData = res?.payload?.data
        if (pdfData instanceof Blob) {
          const link = document.createElement('a')
          link.href = URL.createObjectURL(pdfData)
          link.download = `${fileName}_report.pdf`
          link.click()
        } else {
          console.error('Unexpected response format: not a Blob')
        }
        setIsPdfDownload(false)
      }
      setIsPdfDownload(false)
    })
  }

  return (
    <>
      <Button
        onClick={handlePdfBtnClick}
        startIcon={<DownloadIcon width='20px' />}
        sx={{
          height: 25,
          padding: '0 10px'
        }}
        size='small'
        variant='outlined'
      >
        {isPdfDownload ? <CircularProgress size={15} color='inherit' /> : 'Report'}
      </Button>
    </>
  )
}

export default ReportBtn
