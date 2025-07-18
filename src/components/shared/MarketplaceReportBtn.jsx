'use client'
import { Button, CircularProgress } from '@mui/material'
import DownloadIcon from '@assets/icons/svgs/download.svg'
import { downloadTransactionReportAction } from '@/redux/marketplace/action'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

const ReportBtn = ({ fileName = '', reportId = null }) => {
  const [isPdfDownload, setIsPdfDownload] = useState(false)

  const dispatch = useDispatch()
  const handlePdfBtnClick = () => {
    setIsPdfDownload(true)
    dispatch(downloadTransactionReportAction({ id: reportId })).then(res => {
      // if (res?.payload?.status == 200) {
      if (!(res.payload instanceof Blob)) throw new Error('Unexpected response format')

      const blobUrl = URL.createObjectURL(res.payload)
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = `${fileName}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(blobUrl)

      setIsPdfDownload(false)
      // }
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
