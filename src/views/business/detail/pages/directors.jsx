import { Modules } from '@/utils/enums/enums'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import AttachmentList from '@/views/shared/attachments/list'
import { Accordion, AccordionDetails, AccordionSummary, Box, Divider, Grid, TextField, Typography } from '@mui/material'

const BusinessDirectors = ({ directorsData = [] }) => {
  return (
    <>
      <>
        <Box display='flex' justifyContent='space-between' alignItems='center' className='mt-4'>
          <Typography variant='h6' gutterBottom>
            Directors
          </Typography>
        </Box>

        {directorsData && directorsData.length > 0 ? (
          directorsData.map((director, index) => {
            return (
              <Accordion key={director.id}>
                <AccordionSummary
                  id={`panel-header-${index}`}
                  aria-controls={`panel-content-${index}`}
                  sx={{
                    backgroundColor: '#F3F4F6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%'
                  }} // Ensure full width for the summary
                >
                  {/* Director Name */}
                  <Typography sx={{ flexGrow: 1 }}>{`${director.firstName} ${director.lastName}`}</Typography>

                  {/* Delete Icon (aligned to the right) */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                      gap: '8px',
                      marginRight: '5px'
                    }}
                  >
                    <AMLReportBtn requesterId={director?.id} fileName={director?.firstName} />
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ marginTop: '15px' }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='First Name'
                        value={director.firstName || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Middle Name'
                        value={director.middleName || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Last Name'
                        value={director.lastName || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Email'
                        value={director.email || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Phone Number'
                        value={director.phoneNumber || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='City'
                        value={director.city || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Province'
                        value={director.province || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Postal Code'
                        value={director.postalCode || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={12}>
                      <TextField
                        size='small'
                        fullWidth
                        label='Address'
                        value={director.address || 'N/A'}
                        InputProps={{ readOnly: true }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Divider />
                    </Grid>

                    <AttachmentList
                      onFinalFinish={() => {}}
                      documents={director?.documents}
                      module={Modules.DIRECTOR}
                      requeserId={director.id}
                    />
                  </Grid>
                </AccordionDetails>
              </Accordion>
            )
          })
        ) : (
          <Typography variant='body2'>No directors available.</Typography>
        )}
      </>
    </>
  )
}

export default BusinessDirectors
