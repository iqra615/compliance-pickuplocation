'use client'

import { Box, Button, Grid, TextField, CircularProgress, Typography } from '@mui/material';
import { useState } from 'react';
import RefreshIcon from '@assets/icons/svgs/refersh.svg';

const PickupLocationFilter = ({ filterSelection, setFilterSelection, onRefreshCilcked, isSearchLoading, onSeachClick }) => {
  const [searchText, setSearchText] = useState('')

  // Handle search when search button is clicked
  const handleSearchClick = () => {
    if (searchText.trim()) {
      onSeachClick(searchText);  // Trigger the search if the text is not empty
    }
  };

  // Handle input field change
  const handleInputChange = (e) => {
    setSearchText(e.target.value);
  };

  // Handle Enter key press to trigger search
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };

  return (
    <Grid
      container
      spacing={4}
      sx={{
        backgroundColor: '#F3F4F6',
        padding: '16px',
      }}
    >
      <Grid item xs={12} sm={6}>
        <Typography variant="body2" sx={{ mb: 1, color: 'black' }}>
          Search
        </Typography>
        <TextField
          fullWidth
          type="text"
          placeholder="Search by text"
          size="small"
          value={searchText}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}  // Trigger search on Enter key
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <Box display="flex" gap={1}>
          <Button
            disabled={isSearchLoading}
            variant="contained"
            onClick={handleSearchClick}  // Trigger search when clicked
            size="small"
          >
            {isSearchLoading ? <CircularProgress size={24} color="inherit" /> : 'Search'}
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="secondary"
            onClick={() => {
              setSearchText('');
              onSeachClick('');  // Reset search and fetch all locations
            }}
          >
            <RefreshIcon />
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};

export default PickupLocationFilter;
