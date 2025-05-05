import { Card, CardHeader, Divider, Typography } from '@mui/material'
import AmlReportTable from './table'
import { FeatureEnums } from '@/utils/enums/enums'

const AmlReportTableWrapper = ({ fileName = '', featureId = '', requesterId = null }) => {
  const getTitleByFeatureId = () => {
    if (featureId == FeatureEnums.CUSTOMER) {
      return 'Customer AML Reports'
    } else if (featureId == FeatureEnums.BENEFICIARY) {
      return 'Beneficiary AML Reports'
    } else {
      return ''
    }
  }

  return (
    <>
      <Card>
        <CardHeader
          sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
          title={
            <Typography variant='h6' sx={{ color: 'black' }}>
              {getTitleByFeatureId()}
            </Typography>
          }
        />
        <Divider />

        <AmlReportTable requesterId={requesterId} fileName={fileName} />
      </Card>
    </>
  )
}
export default AmlReportTableWrapper
