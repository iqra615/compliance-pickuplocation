'use client'
import React, { useEffect, useState } from 'react'
import { Grid, TextField, Typography, Divider, Button, Box, CircularProgress, Chip } from '@mui/material'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'

import { useDispatch } from 'react-redux'
import { getFullBeneficiaryDetailByIdAction } from '@/redux/beneficiary/action'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import BeneficiaryPayoutDetail from '../pages/beneficiary-payout'
import { BeneficiaryType } from '@/utils/enums/enums'
import BankPayoutBeneficiaryDetail from '../pages/bank-payout'
import CashPayoutBeneficiaryDetail from '../pages/cash-payout'

const BeneficiaryAllInformation = ({ type = '', beneficiaryId, createdBy }) => {
  const [beneficiaryData, setBeneficiaryData] = useState(null)

  return (
    <div className='p-2'>
      <Grid container spacing={2}>
        {createdBy && (
          <Grid item xs={12} sm={12}>
            <TellerDetail tellerId={createdBy} />
          </Grid>
        )}
        {type == BeneficiaryType.BANK_PAYOUT && (
          <Grid item xs={12}>
            <BankPayoutBeneficiaryDetail
              beneficiaryId={beneficiaryId}
              onBankPayoutBeneficiryDetail={data => {
                setBeneficiaryData(data)
              }}
            />
          </Grid>
        )}
        {type == BeneficiaryType.CASH_PAYOUT && (
          <Grid item xs={12}>
            <CashPayoutBeneficiaryDetail
              beneficiaryId={beneficiaryId}
              onBankPayoutBeneficiryDetail={data => {
                setBeneficiaryData(data)
              }}
            />
          </Grid>
        )}
        {type != BeneficiaryType.BANK_PAYOUT && type != BeneficiaryType.CASH_PAYOUT && (
          <Grid item xs={12}>
            <BeneficiaryPayoutDetail
              beneficiaryId={beneficiaryId}
              onBankPayoutBeneficiryDetail={data => {
                setBeneficiaryData(data)
              }}
            />
          </Grid>
        )}
      </Grid>
    </div>
  )
}

export default BeneficiaryAllInformation
