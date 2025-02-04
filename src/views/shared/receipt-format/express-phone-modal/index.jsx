import { Box, Button, CircularProgress, Grid, InputLabel, TextField } from '@mui/material'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

const ExpressConversionPhoneNumber = ({ transactionId, onFinalFinish }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [phoneNoState, setPhoneNumberState] = useState(null)
  const [errorMsgPhoneNo, setErrorMsgPhoneNo] = useState(null)
  const dispatch = useDispatch()

  const validateForm = () => {
    let isValid = true
    let errors = ''

    if (!phoneNoState) {
      errors = 'Phone Number is required'
      isValid = false
    }
    setErrorMsgPhoneNo(errors)
    return isValid
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (validateForm()) {
      setIsLoading(true)
      const data = {
        payload: {
          contactNumber: phoneNoState
        },
        id: transactionId
      }
    }
  }
  return (
    <>
      <Grid container spacing={5} sx={{ p: '15px' }}>
        <Grid item xs={12} sm={12}>
          <InputLabel sx={{ fontSize: '0.8rem', mb: '5px' }}>Phone Number</InputLabel>
          <TextField
            size='small'
            fullWidth
            name='phoneNo'
            value={phoneNoState}
            onChange={e => {
              const value = e.target.value
              if (/^\d*$/.test(value)) {
                setPhoneNumberState(value)
                setErrorMsgPhoneNo('')
              }
            }}
            error={Boolean(errorMsgPhoneNo)}
            helperText={errorMsgPhoneNo}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <Box display='flex' justifyContent='center'>
            <Button
              size='small'
              disabled={isLoading}
              onClick={handleSubmit}
              variant='contained'
              sx={{
                paddingLeft: '20px',
                paddingRight: '20px'
              }}
            >
              {isLoading ? <CircularProgress size={20} color='inherit' /> : 'Send SMS'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}
export default ExpressConversionPhoneNumber
