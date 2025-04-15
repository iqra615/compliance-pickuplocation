'use client'
import { Box, Button, Grid, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'

import AllTransactionStatusPage from '@/views/transactions/pages'
import AllCustomer from '@/views/customer/pages'
import AllBeneficiariesPage from '@/views/beneficiary/pages'
import AllBusinessPage from '@/views/business/pages'
import useUserPermissionByFeatureEnum from '@/custom-hooks/feature-permission'
import { featurePermissionEnum } from '@/utils/permisionEnums'

const Dashboard = ({}) => {
  const hasCustomerPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.CUSTOMER)
  const hasBeneficiaryPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.BENEFICIARY)
  const hasBusinessPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.BUSINESS)
  const hasTransactionStatusPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.TRANSACTION_STATUS)

  return (
    <Grid container spacing={6}>
      <Grid item xs={12} sm={12}>
        <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
          <Typography variant='h5' sx={{ textAlign: 'left' }}>
            {'Pending Activities'}
          </Typography>
        </Box>
      </Grid>
      {hasTransactionStatusPermission && (
        <Grid item xs={12} md={12}>
          <AllTransactionStatusPage isDashboardView={true} />
        </Grid>
      )}
      {hasCustomerPermissionPermission && (
        <Grid item xs={12} md={6}>
          <AllCustomer isDashboardView={true} />
        </Grid>
      )}
      {hasBeneficiaryPermissionPermission && (
        <Grid item xs={12} md={6}>
          <AllBeneficiariesPage isDashboardView={true} />
        </Grid>
      )}
      {hasBusinessPermissionPermission && (
        <Grid item xs={12} md={12}>
          <AllBusinessPage isDashboardView={true} />
        </Grid>
      )}
    </Grid>
  )
}

export default Dashboard
