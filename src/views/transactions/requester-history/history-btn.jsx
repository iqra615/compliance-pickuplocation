'use client'
import { Button } from '@mui/material'
import { useState } from 'react'
import TransactionHistory from '@assets/icons/svgs/transaction-history.svg'
import RequesterTransactionHistoryModal from './modal'

const RequesterTransactionHistoryBtn = ({ requesterId, title = '' }) => {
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
        Transactions
      </Button>

      {isHistoryOpen && (
        <RequesterTransactionHistoryModal
          open={isHistoryOpen}
          setOpen={setIsHistoryOpen}
          requesterId={requesterId}
          title={title}
        />
      )}
    </>
  )
}

export default RequesterTransactionHistoryBtn
