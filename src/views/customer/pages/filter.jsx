'use client'
import { Box, Button, Grid, TextField, CircularProgress } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import RefreshIcon from '@assets/icons/svgs/refersh.svg'
import toast from 'react-hot-toast'

const CustomerFilter = ({ onRefreshCilcked, isSearchLoading, onSeachClick }) => {
  const [searchText, setSearchText] = useState('')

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
      sx={{
        backgroundColor: '#F3F4F6',
        padding: '16px'
      }}
    >
      <Grid item xs={12} sm={4}>
        <Box display='flex'>
          <TextField
            fullWidth
            type='text'
            placeholder='Search By (Phone No , Account , First or Last Name, Email)'
            size='small'
            value={searchText}
            onKeyDown={handleKeyDown}
            onChange={handleInputChange}
            sx={{
              '& input': {
                fontSize: '12px' // Set your desired font size here
              },
              '& .MuiInputBase-input::placeholder': {
                fontSize: '10px' // Reduce placeholder font size as well
              }
            }}
          />
          <Button
            disabled={isSearchLoading}
            variant='contained'
            onClick={handleSearchClick}
            size='small'
            sx={{ marginLeft: '15px' }}
          >
            {isSearchLoading ? <CircularProgress size={24} color='inherit' /> : 'Search'}
          </Button>
          <Button
            size='small'
            variant='outlined'
            color='secondary'
            onClick={() => {
              setSearchText('')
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
