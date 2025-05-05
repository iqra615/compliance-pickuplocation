import { getBankPayoutByBeneficiaryIdAction } from '@/redux/beneficiary/action'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import BeneficiaryAttachmentList from './attachment-list'
import { BeneficiaryTypeEnum, FeatureEnums, Modules } from '@/utils/enums/enums'
import { BeneficiaryRegionalTypeEnum } from '@/utils/helpers/beneficiary'
import NoteComponent from '@/views/note-comments'
import AmlReportTableWrapper from '@/views/shared/aml/table'

const BankPayoutBeneficiaryDetail = ({
  isShowNotes = true,
  onBankPayoutBeneficiryDetail = () => {},
  beneficiaryId = null
}) => {
  const [beneficiaryDetailState, setBeneficiaryDetailState] = useState(null)
  const [isBeneficiaryLoading, setIsBeneficiaryLoading] = useState(false)

  const dispatch = useDispatch()

  const fetchBeneficiaryDetail = beneficiaryId => {
    setIsBeneficiaryLoading(true)
    dispatch(getBankPayoutByBeneficiaryIdAction(beneficiaryId)).then(res => {
      if (res?.payload?.status == 200) {
        setBeneficiaryDetailState(res?.payload?.data)
        onBankPayoutBeneficiryDetail(res?.payload?.data)
      }
      setIsBeneficiaryLoading(false)
    })
  }
  useEffect(() => {
    if (beneficiaryId) {
      fetchBeneficiaryDetail(beneficiaryId)
    }
  }, [beneficiaryId])

  if (isBeneficiaryLoading)
    return (
      <Grid
        item
        xs={12}
        md={12}
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}
      >
        <CircularProgress size={24} color='inherit' />
      </Grid>
    )

  const beneficiaryDetail = [
    { key: 'type', label: 'Type', value: 'Bank Payout' },
    { key: 'beneficiaryType', label: 'Beneficiary Type', value: beneficiaryDetailState?.beneficiaryType },
    { key: 'complianceStatus', label: 'Compliance Status', value: beneficiaryDetailState?.complianceStatus },
    { key: 'status', label: 'Status', value: beneficiaryDetailState?.status },
    { key: 'nameLocal', label: 'Name', value: beneficiaryDetailState?.name },
    { key: 'Nickname', label: 'Nick Name', value: beneficiaryDetailState?.Nickname },
    { key: 'contactNumber', label: 'Contact Number', value: beneficiaryDetailState?.contactNumber },
    { key: 'country', label: 'Country', value: beneficiaryDetailState?.country },
    { key: 'currency', label: 'Currency', value: beneficiaryDetailState?.currency },
    { key: 'nationality', label: 'Nationality', value: beneficiaryDetailState?.nationality },
    { key: 'address', label: 'Address', value: beneficiaryDetailState?.address },
    { key: 'state', label: 'State', value: beneficiaryDetailState?.state },
    { key: 'city', label: 'City', value: beneficiaryDetailState?.city },
    { key: 'postalCode', label: 'Postal Code', value: beneficiaryDetailState?.postalCode },
    { key: 'ibanAccount', label: 'IBAN Account', value: beneficiaryDetailState?.ibanAccount },
    { key: 'bankName', label: 'Bank Name', value: beneficiaryDetailState?.bankName },
    { key: 'bicSwift', label: 'BIC/SWIFT', value: beneficiaryDetailState?.bicSwift },
    { key: 'transitNumber', label: 'Transit Number', value: beneficiaryDetailState?.transitNumber },
    { key: 'institutionNumber', label: 'Institution Number', value: beneficiaryDetailState?.institutionNumber },
    { key: 'sortCode', label: 'Sort Code', value: beneficiaryDetailState?.sortCode },
    { key: 'routingNumber', label: 'Routing Number', value: beneficiaryDetailState?.routingNumber },
    { key: 'abaCode', label: 'ABA Code', value: beneficiaryDetailState?.abaCode },
    { key: 'relationship', label: 'Relationship', value: beneficiaryDetailState?.relationship },
    { key: 'nationalityCode', label: 'Nationality Code', value: beneficiaryDetailState?.nationalityCode },
    { key: 'date', label: 'Date', value: beneficiaryDetailState?.date }
  ]

  const getSmGridSize = key => {
    switch (key) {
      case 'email':
        return 6
      case 'address':
        return 8
      case 'idDocType':
        return 6
      default:
        return 4
    }
  }

  return (
    <>
      <Card>
        <CardHeader
          sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
          title={<Typography variant='h6'>Beneficiary Information</Typography>}
          action={
            <>
              {beneficiaryDetailState?.beneficiaryType?.toLowerCase() ==
                BeneficiaryRegionalTypeEnum.PERSONAL.toLowerCase() && (
                <AMLReportBtn requesterId={beneficiaryId} fileName={beneficiaryDetailState?.nameLocal} />
              )}
            </>
          }
        />
        <Divider />

        <CardContent>
          <Grid container spacing={2}>
            <Grid container item spacing={2} xs={12}>
              {beneficiaryDetail.map((detail, index) => (
                <Grid item xs={12} sm={getSmGridSize(detail.key)} md={getSmGridSize(detail.key)} key={index}>
                  <div className='card mb-1 rounded-xl'>
                    <div className='card-body'>
                      <div className='flex items-center space-x-3 p-2'>
                        <div className='flex-grow text-left'>
                          <span className='block text-sm text-gray-500 dark:text-gray-400'>{detail.label}</span>
                          <div className='flex items-center'>
                            <span
                              style={{
                                color: detail?.color ? detail?.color : 'black',
                                fontWeight: 'bold'
                              }}
                            >
                              {detail.value || 'N/A'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Grid>
              ))}
            </Grid>
            <BeneficiaryAttachmentList beneficiaryId={beneficiaryId} />

            {isShowNotes && (
              <Grid item xs={12} sm={12}>
                <NoteComponent module={Modules.BENEFICIARY} resourceId={beneficiaryId} />
              </Grid>
            )}

            <Grid className='mt-3' sm={12} md={12} xs={12}>
              <AmlReportTableWrapper
                featureId={FeatureEnums.BENEFICIARY}
                fileName={beneficiaryDetailState?.nameLocal}
                requesterId={beneficiaryId}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default BankPayoutBeneficiaryDetail
