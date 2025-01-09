'use client'

import { Box, Dialog, DialogTitle, Divider, Grid, Typography } from '@mui/material'

import ComplianceDecisionDetail from '.'

const ComplianceDecisionModal = ({ isFinalSubmiting, complianceStatus, data, onFinish = () => {}, open, setOpen }) => {
  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog fullWidth open={open} onClose={handleClose} maxWidth='sm'>
      <DialogTitle variant='h6' className='text-center'>
        Compliance Decision
      </DialogTitle>
      <Grid className='m-2'>
        <ComplianceDecisionDetail
          isFinalSubmiting={isFinalSubmiting}
          complianceStatus={complianceStatus}
          data={data}
          onFinish={onFinish}
        />
      </Grid>
    </Dialog>
  )
}

export default ComplianceDecisionModal
