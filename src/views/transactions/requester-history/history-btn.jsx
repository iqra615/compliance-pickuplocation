'use client'
import { Button } from '@mui/material'
import { useState } from 'react'
import TransactionHistory from '@assets/icons/svgs/transaction-history.svg'
import RequesterTransactionHistoryModal from './modal'

const RequesterTransactionHistoryBtn = ({ requesterId }) => {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  return (
    <>
      <Button
        onClick={() => {
          setIsHistoryOpen(true)
        }}
        startIcon={<TransactionHistory width='20px' />}
        sx={{
          height: 25,
          padding: '0 10px'
        }}
        size='small'
        variant='outlined'
      >
        Transaction History
      </Button>

      {isHistoryOpen && (
        <RequesterTransactionHistoryModal open={isHistoryOpen} setOpen={setIsHistoryOpen} requesterId={requesterId} />
      )}
    </>
  )
}

export default RequesterTransactionHistoryBtn
