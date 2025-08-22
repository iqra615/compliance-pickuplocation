'use client'

import { Modules } from '@/utils/enums/enums'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import AttachmentList from '@/views/shared/attachments/list'

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  Grid,
  TextField,
  Typography
} from '@mui/material'

const PickupLocationDirectors = ({ directorsData = [] }) => {
  return (
    <>
      <Box display='flex' justifyContent='space-between' alignItems='center' className='mt-4'>
        <Typography variant='h6' gutterBottom>
          Pickup Location Managers
        </Typography>
      </Box>

      {directorsData && directorsData.length > 0 ? (
        directorsData.map((director, index) => (
          <Accordion key={director.id || index}>
            <AccordionSummary
              id={`panel-header-${index}`}
              aria-controls={`panel-content-${index}`}
              sx={{
                backgroundColor: '#F3F4F6',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%'
              }}
            >
              <Typography sx={{ flexGrow: 1 }}>{`${director.firstName || ''} ${director.lastName || ''}`}</Typography>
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
                {[
                  ['First Name', director.firstName],
                  ['Middle Name', director.middleName],
                  ['Last Name', director.lastName],
                  ['Email', director.email],
                  ['Phone Number', director.phoneNumber],
                  ['City', director.city],
                  ['Province', director.province],
                  ['Postal Code', director.postalCode],
                  ['Address', director.address]
                ].map(([label, value], idx) => (
                  <Grid item xs={12} sm={idx < 8 ? 6 : 12} key={idx}>
                    <TextField
                      size='small'
                      fullWidth
                      label={label}
                      value={value || 'N/A'}
                      InputProps={{ readOnly: true }}
                    />
                  </Grid>
                ))}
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
        ))
      ) : (
        <Typography variant='body2'>No managers available.</Typography>
      )}
    </>
  )
}

export default PickupLocationDirectors
