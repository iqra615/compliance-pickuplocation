import { Box, Button, CircularProgress, Grid, IconButton, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import ArrowDownIcon from '@assets/icons/svgs/arrow-down-small.svg'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

const ComplianceDecisionDetail = ({ isFinalSubmiting, data, complianceStatus, onFinish }) => {
  const { prevStatus, newStatus } = data

  const [status, setStatus] = useState(null)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    setStatus(newStatus)
  }, [])

  const onFinalSubmit = () => {
    if (!status) {
      toast.error('Status is Required')
      return
    }
    onFinish(status, notes)
  }

  const renderStatusIcon = status => {
    const statusColors = {
      Approved: 'green',
      OnHold: 'orange',
      Rejected: 'red',
      Pending: 'orange'
    }

    return (
      <IconButton
        sx={{
          backgroundColor: statusColors[status],
          width: 15,
          height: 15,
          borderRadius: '50%',
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      />
    )
  }

  return (
    <>
      <Grid container spacing={5} sx={{ p: '15px' }}>
        <Grid item xs={12} sm={6}>
          <InputLabel sx={{ fontSize: '0.8rem' }}>Previous Status</InputLabel>
          <TextField size='small' fullWidth value={prevStatus || ''} InputProps={{ readOnly: true }} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel sx={{ fontSize: '0.8rem' }}>New Status</InputLabel>
          <Select
            fullWidth
            defaultValue={newStatus}
            value={status}
            onChange={e => {
              const newValue = e.target.value
              setStatus(newValue)
            }}
            size='small'
            IconComponent={ArrowDownIcon}
          >
            {complianceStatus.map((value, index) => {
              return (
                <MenuItem key={index} value={value}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {renderStatusIcon(value)}
                    <Box sx={{ ml: 1 }}>{value}</Box>
                  </Box>
                </MenuItem>
              )
            })}
          </Select>
        </Grid>

        <Grid item xs={12} sm={12}>
          <InputLabel sx={{ fontSize: '0.8rem' }}>Notes</InputLabel>
          <TextField
            size='small'
            fullWidth
            multiline
            rows={5} // Set default rows to 3
            value={notes}
            onChange={e => {
              setNotes(e.target.value)
            }}
          />
        </Grid>

        <Grid item xs={12} sm={12}>
          <Box display='flex' justifyContent='center'>
            <Button variant='contained' color='primary' onClick={onFinalSubmit} disabled={isFinalSubmiting}>
              {isFinalSubmiting ? <CircularProgress size={20} color='inherit' /> : 'Confirm'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default ComplianceDecisionDetail
