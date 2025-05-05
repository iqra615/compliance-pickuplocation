'use client'
import { Button, CircularProgress } from '@mui/material'
import DownloadIcon from '@assets/icons/svgs/download.svg'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { findAmlDocumentByAmlIdAction, getAMLDocumentByIdAction } from '@/redux/customer/action'

const AMLReportBtn = ({ byAmlId = false, fileName = '', requesterId = null }) => {
  const [isPdfDownload, setIsPdfDownload] = useState(false)

  const dispatch = useDispatch()
  const handlePdfBtnClick = () => {
    setIsPdfDownload(true)

    if (byAmlId) {
      dispatch(findAmlDocumentByAmlIdAction(requesterId)).then(res => {
        if (res?.payload?.status == 200) {
          const pdfData = res?.payload?.data
          if (pdfData instanceof Blob) {
            const link = document.createElement('a')
            link.href = URL.createObjectURL(pdfData)
            link.download = `${fileName}_AML_report.pdf`
            link.click()
          } else {
            console.error('Unexpected response format: not a Blob')
          }
          setIsPdfDownload(false)
        }
        setIsPdfDownload(false)
      })
    } else {
      dispatch(getAMLDocumentByIdAction(requesterId)).then(res => {
        if (res?.payload?.status == 200) {
          const pdfData = res?.payload?.data
          if (pdfData instanceof Blob) {
            const link = document.createElement('a')
            link.href = URL.createObjectURL(pdfData)
            link.download = `${fileName}_AML_report.pdf`
            link.click()
          } else {
            console.error('Unexpected response format: not a Blob')
          }
          setIsPdfDownload(false)
        }
        setIsPdfDownload(false)
      })
    }
  }

  return (
    <>
      <Button
        onClick={handlePdfBtnClick}
        disabled={isPdfDownload}
        startIcon={<DownloadIcon width='20px' />}
        sx={{
          height: 25,
          padding: '0 10px'
        }}
        size='small'
        variant='outlined'
      >
        {isPdfDownload ? <CircularProgress size={15} color='inherit' /> : 'AML'}
      </Button>
    </>
  )
}

export default AMLReportBtn
