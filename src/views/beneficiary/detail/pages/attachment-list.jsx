import AttachmentUploadModal from '@/views/shared/attachments/modal'
import { Box, Button, Chip, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'
import { getAllTransactionsAttachmentsAction } from '@/redux/transaction/action'
import { Modules } from '@/utils/enums/enums'
import { getAllBeneficiaryAttachmentsAction } from '@/redux/beneficiary/action'

const BeneficiaryAttachmentList = ({ beneficiaryId }) => {
  const dispatch = useDispatch()
  const [attachments, setAttachments] = useState([])

  const [isUploadAttachment, setIsUploadAttacment] = useState(false)

  const handleAddAttachment = () => {
    setIsUploadAttacment(true)
  }

  const fetchAttachments = () => {
    dispatch(getAllBeneficiaryAttachmentsAction(beneficiaryId)).then(res => {
      if (res?.payload?.status == 200) {
        setAttachments(res?.payload?.data)
      }
    })
  }
  useEffect(() => {
    if (beneficiaryId) {
      fetchAttachments()
    }
  }, [beneficiaryId])

  return (
    <>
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
                      {/* Full width for content */}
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
                  style={{ width: '100%', cursor: 'pointer' }} // Ensures full width
                  onClick={() => window.open(document.link, '_blank')}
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
      {isUploadAttachment && (
        <AttachmentUploadModal
          module={Modules.BENEFICIARY}
          id={beneficiaryId}
          onFinish={() => {
            setIsUploadAttacment(false)
            fetchAttachments()
          }}
          open={isUploadAttachment}
          setOpen={setIsUploadAttacment}
          title='Beneficiary Documents'
        />
      )}
    </>
  )
}

export default BeneficiaryAttachmentList
