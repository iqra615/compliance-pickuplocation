import { Card, CardContent, CardHeader, Divider, Grid, TextField, Typography } from '@mui/material'
import { Controller } from 'react-hook-form'

const UserInformation = ({ control = null, errors = null, setValue = null }) => {
  return (
    <Card className='bs-full'>
      <CardHeader
        title={
          <Typography variant='h6' sx={{ color: 'black' }}>
            User Information
          </Typography>
        }
        sx={{
          backgroundColor: '#F3F4F6', // dark:bg-gray-800 equivalent
          padding: '16px'
        }}
      />
      <Divider />
      <CardContent>
        <Grid container spacing={5}>
          <Grid item xs={12} sm={6}>
            <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
              User Name<span style={{ color: 'red' }}> *</span>
            </Typography>
            <Controller
              name='firstName'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  size='small'
                  fullWidth
                  onKeyPress={e => {}}
                  inputProps={{}}
                  InputProps={{}}
                  // {...(errors.firstName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />
            {/* <TextField fullWidth placeholder='' size='small' /> */}
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
              Password<span style={{ color: 'red' }}> *</span>
            </Typography>
            <Controller
              name='firstName'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  size='small'
                  fullWidth
                  onKeyPress={e => {}}
                  inputProps={{}}
                  InputProps={{}}
                  // {...(errors.firstName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />
            {/* <TextField fullWidth placeholder='' size='small' /> */}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default UserInformation
