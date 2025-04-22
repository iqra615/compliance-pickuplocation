'use client'
import React, { useEffect, useState } from 'react'
import { Grid, TextField, Typography, Divider, Button, Box, CircularProgress, Chip } from '@mui/material'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'

import { useDispatch } from 'react-redux'
import { getFullBeneficiaryDetailByIdAction } from '@/redux/beneficiary/action'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import BeneficiaryPayoutDetail from '../pages/beneficiary-payout'
import { BeneficiaryType, Modules } from '@/utils/enums/enums'
import BankPayoutBeneficiaryDetail from '../pages/bank-payout'
import CashPayoutBeneficiaryDetail from '../pages/cash-payout'
import { BeneficiaryTransactionTypeEnum } from '@/utils/helpers/beneficiary'
import NoteComponent from '@/views/note-comments'
import MobilePayoutBeneficiaryDetail from '../pages/mobile-payout'

const BeneficiaryAllInformation = ({ isShowNotes = true, type = '', beneficiaryId, createdBy }) => {
  const [beneficiaryData, setBeneficiaryData] = useState(null)

  return (
    <div className='p-2'>
      <Grid container spacing={2}>
        {createdBy && (
          <Grid item xs={12} sm={12}>
            <TellerDetail tellerId={createdBy} />
          </Grid>
        )}
        {type == BeneficiaryTransactionTypeEnum.BANK_PAYOUT && (
          <Grid item xs={12}>
            <BankPayoutBeneficiaryDetail
              isShowNotes={!isShowNotes}
              beneficiaryId={beneficiaryId}
              onBankPayoutBeneficiryDetail={data => {
                setBeneficiaryData(data)
              }}
            />
          </Grid>
        )}
        {type == BeneficiaryTransactionTypeEnum.CASH_PAYOUT && (
          <Grid item xs={12}>
            <CashPayoutBeneficiaryDetail
              isShowNotes={!isShowNotes}
              beneficiaryId={beneficiaryId}
              onBankPayoutBeneficiryDetail={data => {
                setBeneficiaryData(data)
              }}
            />
          </Grid>
        )}

        {type == BeneficiaryTransactionTypeEnum.MOBILE_PAYOUT && (
          <Grid item xs={12}>
            <MobilePayoutBeneficiaryDetail
              isShowNotes={!isShowNotes}
              beneficiaryId={beneficiaryId}
              onBankPayoutBeneficiryDetail={data => {
                setBeneficiaryData(data)
              }}
            />
          </Grid>
        )}

        {type != BeneficiaryTransactionTypeEnum.BANK_PAYOUT &&
          type != BeneficiaryTransactionTypeEnum.MOBILE_PAYOUT &&
          type != BeneficiaryTransactionTypeEnum.CASH_PAYOUT && (
            <Grid item xs={12}>
              <BeneficiaryPayoutDetail
                isShowNotes={!isShowNotes}
                beneficiaryId={beneficiaryId}
                onBankPayoutBeneficiryDetail={data => {
                  setBeneficiaryData(data)
                }}
              />
            </Grid>
          )}
        {isShowNotes && (
          <Grid item xs={12} sm={12}>
            <NoteComponent module={Modules.BENEFICIARY} resourceId={beneficiaryId} />
          </Grid>
        )}
      </Grid>
    </div>
  )
}

export default BeneficiaryAllInformation
