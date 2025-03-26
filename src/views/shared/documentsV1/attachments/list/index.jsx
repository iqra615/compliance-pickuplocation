import { FeatureEnums } from '@/utils/enums/enums'
import { Box, Button, Card, CardContent, CardHeader, Chip, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'
import DocumentAttachmentWithoutDescriptionModal from '../upload/modal'
import { findAllBusinessAttachmentByBusinessIdAction } from '@/redux/business/action'

const DocumentAttachmentListAndUpload = ({
  isCardView = false,
  id,
  feature,
  initialAttachments = [],
  isFirstTimeApiCall = false,
  modalTitle = '',
  cardTitle = '',
  isAddAllowed = true
}) => {
  const dispatch = useDispatch()
  const [attachments, setAttachments] = useState([])
  const [isUploadAttachment, setIsUploadAttacment] = useState(false)
  const handleAddAttachment = () => {
    setIsUploadAttacment(true)
  }

  const fetchAttachments = () => {
    if (feature == FeatureEnums.BUSINESS) {
      dispatch(findAllBusinessAttachmentByBusinessIdAction(id)).then(res => {
        if (res?.payload?.status == 200) {
          setAttachments(res?.payload?.data)
        }
      })
    }
  }
  useEffect(() => {
    if (isFirstTimeApiCall && id && feature) {
      fetchAttachments()
    } else {
      setAttachments(initialAttachments)
    }
  }, [id])

  const handleCheckMultipleAttachmentAllowed = () => {
    if (feature == FeatureEnums.BUSINESS) {
      return false
    } else {
      return true
    }
  }
  const handleCheckDescriptionAllowed = () => {
    if (feature == FeatureEnums.BUSINESS) {
      return false
    } else {
      return true
    }
  }

  return (
    <>
      {isCardView ? (
        <Card className=''>
          <CardHeader
            title={
              <Typography variant='h6' sx={{ color: 'black' }}>
                {cardTitle}
              </Typography>
            }
            sx={{
              backgroundColor: '#F3F4F6',
              padding: '8px'
            }}
            action={
              isAddAllowed && (
                <Box display='flex' justifyContent='flex-end'>
                  <Button
                    onClick={handleAddAttachment}
                    size='small'
                    variant='contained'
                    color='primary'
                    sx={{
                      height: '25px'
                    }}
                  >
                    Upload Document
                  </Button>
                </Box>
              )
            }
          />
          <Divider />
          <CardContent>
            <AttachmentList attachments={attachments} />
          </CardContent>
        </Card>
      ) : (
        <Grid item xs={12}>
          <Grid container spacing={2} className='mt-4'>
            {attachments.length == 0 && (
              <Grid item xs={12}>
                <Grid container spacing={2} mt={5}>
                  <Grid xs={12}>
                    <div
                      className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                      style={{ width: '100%' }} // Ensures full width
                    >
                      <div className='flex justify-between items-center gap-4 is-full w-full'>
                        <Typography className='font-medium' color='text.primary'>
                          Documents Not Available
                        </Typography>
                        <Button
                          onClick={() => {
                            handleAddAttachment()
                          }}
                          variant='contained'
                          size='small'
                          sx={{
                            height: '25px', // Adjust height as needed
                            borderRadius: '8px' // Set the desired border radius
                          }}
                        >
                          Add Documents
                        </Button>
                      </div>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
            )}
            <Grid container spacing={2}>
              {attachments.length != 0 && (
                <Grid item xs={12}>
                  <Box display='flex' justifyContent='space-between' alignItems='center'>
                    <Typography variant='h6' gutterBottom>
                      Documents
                    </Typography>
                    <Button
                      onClick={() => {
                        handleAddAttachment()
                      }}
                      variant='contained'
                      size='small'
                      sx={{
                        height: '25px', // Adjust height as needed
                        borderRadius: '8px' // Set the desired border radius
                      }}
                    >
                      Add More Documents
                    </Button>
                  </Box>
                </Grid>
              )}

              <Grid item xs={12}>
                {attachments?.map((document, i) => (
                  <div
                    key={i}
                    className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                    style={{ width: '100%' }} // Ensures full width
                  >
                    <div>
                      <AttachmentIcon width={'25px'} height={'25px'} />
                    </div>
                    <div className='flex justify-between items-center gap-4 is-full w-full'>
                      {' '}
                      {/* Full width for content */}
                      <Typography className='font-medium' color='text.primary'>
                        {document.type}
                      </Typography>
                      <div>
                        <Chip
                          label={`View`}
                          color={'primary'}
                          size='small'
                          onClick={() => window.open(document.link, '_blank')}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      )}
      {isUploadAttachment && (
        <DocumentAttachmentWithoutDescriptionModal
          isDescriptionAllowed={handleCheckDescriptionAllowed()}
          isMultipleAttachmentUploadAllowed={handleCheckMultipleAttachmentAllowed()}
          module={feature}
          id={id}
          onFinish={() => {
            setIsUploadAttacment(false)
            fetchAttachments()
          }}
          handleClose={() => {
            setIsUploadAttacment(false)
          }}
          open={isUploadAttachment}
          title={modalTitle}
        />
      )}
    </>
  )
}

const AttachmentList = ({ attachments = [] }) => {
  if (attachments?.length == 0) return null
  return (
    <>
      <Grid container spacing={2} className='mt-1'>
        {attachments?.map((document, i) => {
          return (
            <Grid
              item
              xs={12}
              md={12}
              key={i}
              onClick={() => window.open(document.link, '_blank')}
              sx={{ cursor: 'pointer' }}
            >
              <div className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full'>
                <div>
                  <AttachmentIcon width={'25px'} height={'25px'} />
                </div>
                <div className='flex justify-between items-center gap-4 is-full w-full'>
                  <Typography className='font-medium' color='text.primary'>
                    {document.type}
                  </Typography>
                  <div style={{ flex: '0 0 auto', display: 'flex', gap: '8px' }}>
                    <Chip
                      label={`View`}
                      variant='tonal'
                      size='small'
                      onClick={() => window.open(document.link, '_blank')}
                    />
                  </div>
                </div>
              </div>
            </Grid>
          )
        })}
      </Grid>
    </>
  )
}

export default DocumentAttachmentListAndUpload
