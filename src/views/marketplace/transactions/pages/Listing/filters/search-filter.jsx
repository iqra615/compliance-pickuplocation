'use client'
import { Box, Button, CircularProgress, Grid, TextField } from '@mui/material'
import { useState } from 'react'
import toast from 'react-hot-toast'

const TransactionOtherFilters = ({ onCSVBtnClicked = () => {}, isGenratingReport }) => {
  return (
    <>
      <Grid
        container
        sx={{
          backgroundColor: '#F3F4F6',
          padding: '16px'
        }}
      >
        <Grid item xs={12} sm={4}></Grid>
        <Grid item xs={12} sm={8}>
          <Box display='flex' justifyContent='flex-end'>
            {/* <Button disabled variant='contained' color='primary'>
              Download PDF
            </Button> */}
            <Button
              disabled={isGenratingReport.isCsv}
              onClick={onCSVBtnClicked}
              variant='outlined'
              color='primary'
              sx={{ ml: 3 }}
            >
              {isGenratingReport.isCsv ? <CircularProgress size={24} color='inherit' /> : 'Download CSV'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default TransactionOtherFilters
