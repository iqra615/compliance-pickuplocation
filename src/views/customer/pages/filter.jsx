'use client'
import { Box, Button, Grid, TextField, CircularProgress, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import RefreshIcon from '@assets/icons/svgs/refersh.svg'
import toast from 'react-hot-toast'
import SingleTransactionComplianceStatusDropDown from '@/components/shared/single-transaction-compliance-status-label-dropdown'

const CustomerFilter = ({ filterSelection, setFilterSelection, onRefreshCilcked, isSearchLoading, onSeachClick }) => {
  const [searchText, setSearchText] = useState('')
  const [ComplianceStatus, setComplianceStatus] = useState('')

  const handleSearchClick = () => {
    if (searchText.length < 3) {
      toast.error('Must be at least 3 characters')
      return
    }

    onSeachClick(searchText)
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      handleSearchClick()
    }
  }

  const handleInputChange = e => {
    const value = e.target.value
    setSearchText(value)
  }

  return (
    <Grid
      container
      spacing={4}
      sx={{
        backgroundColor: '#F3F4F6',
        padding: '16px'
      }}
    >
      <Grid item xs={12} sm={2} md={2}>
        <SingleTransactionComplianceStatusDropDown
          label='Compliance Status'
          isMandatory={false}
          selectedState={ComplianceStatus}
          onChange={newItem => {
            if (newItem) {
              setComplianceStatus(newItem.text)
              setFilterSelection(prev => {
                return {
                  ...prev,
                  complianceStatus: newItem?.id
                }
              })
            } else {
              setComplianceStatus('')
              setFilterSelection(prev => {
                return {
                  ...prev,
                  complianceStatus: ''
                }
              })
            }
          }}
        />
      </Grid>
      <Grid item xs={12} sm={3} md={2}>
        <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
          Text
        </Typography>
        <TextField
          // className='mt-5'
          fullWidth
          type='text'
          placeholder='Text'
          size='small'
          value={searchText}
          onKeyDown={handleKeyDown}
          onChange={handleInputChange}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <Box className='mt-6' display='flex'>
          <Button disabled={isSearchLoading} variant='contained' onClick={handleSearchClick} size='small'>
            {isSearchLoading ? <CircularProgress size={24} color='inherit' /> : 'Search'}
          </Button>
          <Button
            size='small'
            variant='outlined'
            color='secondary'
            onClick={() => {
              setSearchText('')
              setComplianceStatus('')
              onRefreshCilcked()
            }}
            sx={{ marginLeft: '15px' }}
          >
            <RefreshIcon />
          </Button>
        </Box>
      </Grid>
    </Grid>
  )
}

export default CustomerFilter
