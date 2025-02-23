import { getSuspiciousReportByIdAction } from '@/redux/teller/action'
import TellerDetail from '@/views/shared/otherDetails/teller-detail'
import { Card, CardContent, CardHeader, Chip, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'

import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

const SuspiciousDetailPage = ({ susReportId, createdBy }) => {
  const [isSusLoading, setIsSusLoading] = useState(false)
  const [suspiciousReportDetail, setSuspociousReportDetail] = useState(null)
  const dispatch = useDispatch()

  const fetchSuspiciousReport = susReportId => {
    setIsSusLoading(true)
    dispatch(getSuspiciousReportByIdAction(susReportId)).then(res => {
      if (res?.payload?.status == 200) {
        setSuspociousReportDetail(res?.payload?.data)
      }
      setIsSusLoading(false)
    })
  }
  useEffect(() => {
    fetchSuspiciousReport(susReportId)
  }, [susReportId])

  const susReportDetail = [
    { key: 'issueType', label: 'Issue Type', value: suspiciousReportDetail?.issueType },
    { key: 'status', label: 'Status', value: suspiciousReportDetail?.status },
    { key: 'incidentDate', label: 'Incident Date', value: suspiciousReportDetail?.incidentDate },
    { key: 'incidentTime', label: 'Incident Time', value: suspiciousReportDetail?.incidentTime },
    { key: 'createdDate', label: 'Created Date', value: suspiciousReportDetail?.createdDate },
    { key: 'incidentDescription', label: 'Incident Description', value: suspiciousReportDetail?.incidentDescription }
  ]

  const getSmGridSize = key => {
    switch (key) {
      case 'incidentDescription':
        return 12

      default:
        return 4
    }
  }

  if (isSusLoading)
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

  return (
    <div className='p-2'>
      <Grid container spacing={2}>
        {createdBy && (
          <Grid item xs={12} sm={12}>
            <TellerDetail tellerId={createdBy} />
          </Grid>
        )}
        <Grid item xs={12}>
          <Card>
            <CardHeader
              sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
              title={<Typography variant='h6'>Suspicious Report Information</Typography>}
            />
            <Divider />

            <CardContent>
              <Grid container spacing={2}>
                <Grid container item spacing={2} xs={12}>
                  {susReportDetail.map((detail, index) => (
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
                <Grid item xs={12}>
                  {suspiciousReportDetail?.attachment?.map((document, i) => (
                    <div
                      key={i}
                      className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                      style={{ width: '100%', cursor: 'pointer' }} // Ensures full width
                      onClick={() => window.open(document.link, '_blank')}
                    >
                      <div>
                        <AttachmentIcon width={'25px'} height={'25px'} />
                      </div>
                      <div className='flex justify-between items-center gap-4 is-full w-full'>
                        <Typography className='font-medium' color='text.primary'>
                          Attachment
                        </Typography>
                        <div>
                          <Chip
                            label={`View`}
                            color={'primary'}
                            size='small'
                            onClick={() => window.open(document, '_blank')}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  )
}

export default SuspiciousDetailPage
