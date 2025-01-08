'use client'
import { Box, Button, CircularProgress, Grid, TextField } from '@mui/material'
import { useState } from 'react'
import toast from 'react-hot-toast'

const SearchFilter = ({ onRefreshClicked, isSearchLoading, onSeachClick }) => {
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
    // Only allow digits 0-9
    // if (/^[0-9]*$/.test(value)) {
    // }
  }

  return (
    <>
      <Grid
        container
        sx={{
          backgroundColor: '#F3F4F6', // Same background color as in your DashboardStatistics
          padding: '16px'
        }}
      >
        <Grid item xs={12} sm={4}>
          {/* <Box display='flex'>
            <TextField
              fullWidth
              type='text'
              placeholder='Search ...'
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
                onRefreshClicked()
              }}
              sx={{ marginLeft: '15px' }}
            >
              <RefreshIcon />
            </Button>
          </Box> */}
        </Grid>
        <Grid item xs={12} sm={8}>
          <Box display='flex' justifyContent='flex-end'>
            <Button disabled variant='contained' color='primary'>
              Download PDF
            </Button>
            <Button disabled variant='contained' color='primary' sx={{ ml: 3 }}>
              Download CSV
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default SearchFilter
