import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'

const RegionInformation = () => {
  return (
    <Card className='bs-full'>
      <CardHeader
        title={
          <Typography variant='h6' sx={{ color: 'black' }}>
            Region Information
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
          <Grid item xs={12} sm={4}></Grid>{' '}
        </Grid>
      </CardContent>
    </Card>
  )
}

export default RegionInformation
