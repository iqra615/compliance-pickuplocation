'use client'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import {
  CardContent,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
  Box,
  Button,
  CircularProgress
} from '@mui/material'
import RefreshIcon from '@assets/icons/svgs/refersh.svg'
import { useState } from 'react'
import toast from 'react-hot-toast'
import SingleTransactionTypeDropdown from '@/components/shared/single-transaction-types-label-dropdown'
import SingleTransactionComplianceStatusDropDown from '@/components/shared/single-transaction-compliance-status-label-dropdown'

const TransactionFilters = ({ onRefreshClicked, isSearchLoading, onSeachClick }) => {
  const [searchText, setSearchText] = useState('')

  const handleSearchClick = () => {
    onSeachClick(searchText)
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      if (searchText.length < 3) {
        toast.error('Must be at least 3 characters')
        return
      }
      handleSearchClick()
    }
  }

  const handleInputChange = e => {
    const value = e.target.value
    setSearchText(value)
    // Only allow digits 0-9
    // if (/^[0-9]*$/.test(value)) {
    // }
  }

  return (
    <Grid container spacing={1} sx={{ p: 2 }}>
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
      <Grid item xs={12} sm={4} md={2}>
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

              onRefreshClicked()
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

export default TransactionFilters
