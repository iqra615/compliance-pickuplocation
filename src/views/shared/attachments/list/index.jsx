import { useState } from 'react'
import AttachmentUploadModal from '../modal'
import AttachmentIcon from '@assets/icons/svgs/attachment.svg'
import { Box, Button, Chip, Grid, Typography } from '@mui/material'

const AttachmentList = ({ allowAddNewDocument = true, onFinalFinish, documents = [], module, requeserId }) => {
  const [uploadDocument, setUploadDocument] = useState({
    isUpload: false,
    requeserId: requeserId
  })

  const onAddDocumentsClicked = requeserId => {
    setUploadDocument({
      requeserId: requeserId,
      isUpload: true
    })
  }

  return (
    <>
      <Grid item xs={12}>
        <Grid container spacing={2} className='mt-4'>
          {allowAddNewDocument && documents?.length == 0 && (
            <Grid item xs={12}>
              <Grid container spacing={2} mt={5}>
                <Grid xs={12}>
                  <div
                    className='flex items-center gap-4 border p-2 rounded-lg shadow-sm w-full' // Full width
                    style={{ width: '100%' }} // Ensures full width
                  >
                    <div className='flex justify-between items-center gap-4 is-full w-full'>
                      <Typography className='font-medium' color='text.primary'>
                        Other Documents Not Available
                      </Typography>
                      <Button
                        onClick={() => {
                          onAddDocumentsClicked(requeserId)
                        }}
                        variant='contained'
                        size='small'
                        sx={{
                          height: '25px',
                          borderRadius: '8px'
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
            {documents?.length != 0 && (
              <Grid item xs={12}>
                <Box display='flex' justifyContent='space-between' alignItems='center'>
                  <Typography variant='h6' gutterBottom>
                    Other Documents
                  </Typography>
                  {allowAddNewDocument && (
                    <Button
                      onClick={() => {
                        onAddDocumentsClicked(requeserId)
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
                  )}
                </Box>
              </Grid>
            )}

            <Grid item xs={12}>
              {documents?.map((document, i) => (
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

      {uploadDocument.isUpload && uploadDocument.requeserId && (
        <AttachmentUploadModal
          id={uploadDocument.requeserId}
          open={uploadDocument.isUpload}
          module={module}
          title='Upload Documents'
          onFinish={hasSubmited => {
            if (hasSubmited) {
              onFinalFinish()
            }
            setUploadDocument({
              isUpload: false,
              requeserId: null
            })
          }}
        />
      )}
    </>
  )
}

export default AttachmentList
