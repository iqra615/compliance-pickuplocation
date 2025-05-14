import { useState } from 'react'
import { Grid, InputLabel, TextField, Button, IconButton, CircularProgress } from '@mui/material'
import EyeOpen from '@assets/icons/svgs/eye-open.svg'
import EyeClose from '@assets/icons/svgs/eye-close.svg'
import { useDispatch, useSelector } from 'react-redux'

import { updatePasswordAction } from '@/redux/user/action'

const UpdateUserPassword = ({ onFinalFinish = () => {} }) => {
  const { userInfo } = useSelector(state => state.authUser)
  const [isLoading, setIsLoading] = useState(false)

  const dispatch = useDispatch()
  const [pswdInputState, setPswdInputState] = useState({
    prevPaswd: '',
    newPaswd: '',
    newVerifiyedPaswd: ''
  })

  const [errorMessages, setErrorMessages] = useState({
    prevPaswd: '',
    newPaswd: '',
    newVerifiyedPaswd: ''
  })

  const [passwordVisibility, setPasswordVisibility] = useState({
    prevPaswd: false,
    newPaswd: false,
    newVerifiyedPaswd: false
  })

  const handlePasswordChange = e => {
    const { name, value } = e.target
    setPswdInputState(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handlePasswordVisibilityToggle = field => {
    setPasswordVisibility(prevVisibility => ({
      ...prevVisibility,
      [field]: !prevVisibility[field]
    }))
  }

  const validateForm = () => {
    let isValid = true
    let errors = { prevPaswd: '', newPaswd: '', newVerifiyedPaswd: '' }

    if (!pswdInputState.prevPaswd) {
      errors.prevPaswd = 'Previous password is required'
      isValid = false
    }
    if (!pswdInputState.newPaswd) {
      errors.newPaswd = 'New password is required'
      isValid = false
    }
    if (pswdInputState.newPaswd !== pswdInputState.newVerifiyedPaswd) {
      errors.newVerifiyedPaswd = 'Passwords do not match'
      isValid = false
    }
    setErrorMessages(errors)
    return isValid
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (validateForm()) {
      setIsLoading(true)
      const data = {
        id: userInfo?.user,
        payload: {
          oldPassword: pswdInputState.prevPaswd,
          newPassword: pswdInputState.newVerifiyedPaswd
        }
      }

      dispatch(updatePasswordAction(data)).then(res => {
        if (res?.payload?.status == 200) {
          onFinalFinish()
        }
        setIsLoading(false)
      })
    }
  }

  return (
    <>
      <Grid container spacing={5} sx={{ p: '15px' }}>
        <Grid item xs={12} sm={12}>
          <InputLabel sx={{ fontSize: '0.8rem' }}>Previous Password</InputLabel>
          <TextField
            size='small'
            fullWidth
            name='prevPaswd'
            value={pswdInputState.prevPaswd}
            onChange={handlePasswordChange}
            type={passwordVisibility.prevPaswd ? 'text' : 'password'}
            error={Boolean(errorMessages.prevPaswd)}
            helperText={errorMessages.prevPaswd}
            InputProps={{
              endAdornment: (
                <IconButton onClick={() => handlePasswordVisibilityToggle('prevPaswd')} edge='end'>
                  {passwordVisibility.prevPaswd ? <EyeOpen /> : <EyeClose />}
                </IconButton>
              )
            }}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <InputLabel sx={{ fontSize: '0.8rem' }}>New Password</InputLabel>
          <TextField
            size='small'
            fullWidth
            name='newPaswd'
            value={pswdInputState.newPaswd}
            onChange={handlePasswordChange}
            type={passwordVisibility.newPaswd ? 'text' : 'password'}
            error={Boolean(errorMessages.newPaswd)}
            helperText={errorMessages.newPaswd}
            InputProps={{
              endAdornment: (
                <IconButton onClick={() => handlePasswordVisibilityToggle('newPaswd')} edge='end'>
                  {passwordVisibility.newPaswd ? <EyeOpen /> : <EyeClose />}
                </IconButton>
              )
            }}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <InputLabel sx={{ fontSize: '0.8rem' }}>Verify New Password</InputLabel>
          <TextField
            size='small'
            fullWidth
            name='newVerifiyedPaswd'
            value={pswdInputState.newVerifiyedPaswd}
            onChange={handlePasswordChange}
            type={passwordVisibility.newVerifiyedPaswd ? 'text' : 'password'}
            error={Boolean(errorMessages.newVerifiyedPaswd)}
            helperText={errorMessages.newVerifiyedPaswd}
            InputProps={{
              endAdornment: (
                <IconButton onClick={() => handlePasswordVisibilityToggle('newVerifiyedPaswd')} edge='end'>
                  {passwordVisibility.newVerifiyedPaswd ? <EyeOpen /> : <EyeClose />}
                </IconButton>
              )
            }}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <Button disabled={isLoading} onClick={handleSubmit} variant='contained' fullWidth>
            {isLoading ? <CircularProgress size={20} color='inherit' /> : 'Update Password'}
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default UpdateUserPassword
