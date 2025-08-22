'use client'

import React, { useEffect, useState } from 'react';
import { Box, Button, Grid, Typography, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, TextField, Paper, TablePagination } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@assets/icons/svgs/refersh.svg';
import AddPickupLocationDrawer from './detail/drawer/AddPickupLocationDrawer'; // Ensure the drawer component is imported
import { getAllPickupLocationsAction, deletePickupLocationAction } from '@/redux/pickuplocation/action'; // Import actions

const PickupLocation = () => {
  const [pickupLocations, setPickupLocations] = useState([]);  // State to hold the fetched pickup locations
  const [searchTerm, setSearchTerm] = useState('');  // State for search term
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);  // State for controlling drawer visibility
  const [loading, setLoading] = useState(false);  // State to track loading
  const [pagination, setPagination] = useState({ pageNumber: 1, pageSize: 10 });  // Pagination state
  const [totalRecords, setTotalRecords] = useState(0); // Total records for pagination

  const dispatch = useDispatch();

  // Fetch pickup locations with a search term
  const fetchPickupLocations = async (searchText = '') => {
    setLoading(true);
    const payload = {
      page: pagination.pageNumber,
      pageSize: pagination.pageSize,
      text: searchText,  // Pass the search text to the backend
    };

    dispatch(getAllPickupLocationsAction({ requestObj: payload })).then(res => {
      if (res?.payload?.status === 200) {
        const data = res?.payload?.data?.records;
        const totalRecords = res?.payload?.data?.totalRecords;
        setPickupLocations(data); // Update the state with the fetched data
        setTotalRecords(totalRecords); // Set the total records for pagination
      }
    });

    setLoading(false);
  };

  // Handle pagination change (page number or rows per page)
  const onPaginationChange = (newPagination) => {
    setPagination(newPagination);  // Update pagination state
  };

  // Trigger search based on search term
  const handleSearch = () => {
    fetchPickupLocations(searchTerm);  // Fetch filtered data based on searchTerm
  };

  const handleRefresh = () => {
    setSearchTerm('');  // Reset search term
    fetchPickupLocations();  // Fetch all pickup locations without filter
  };

  // Handle delete action
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this location?')) return;
    dispatch(deletePickupLocationAction(id)); // Dispatch delete action
  };

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);  // Open the drawer
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);  // Close the drawer
  };

  useEffect(() => {
    fetchPickupLocations(); // Initial fetch when the component mounts
  }, [pagination]);  // Fetch when pagination state changes

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Box sx={{ borderLeft: '4px solid #E67A78', pl: 2, mb: 2 }}>
          <Typography variant="h5">Pickup Locations</Typography>
        </Box>
      </Grid>


      <Grid item xs={12}>

        <Box sx={{ backgroundColor: '#f5f5f5', p: 2, borderRadius: 1 , paddingTop: '10px',  paddingBottom: '10px',   paddingRight: '10px',paddingLeft: '15px', borderBottom: '1px solid #ccc', pb: 1  }}>
          <Box sx={{ borderBottom: '2px solid #ccc', pb: 4, mb: 2, paddingTop: '4px' ,   paddingRight: '100px' ,paddingLeft: '8px'}}>
            <Typography variant="h6" sx={{  }}>
              Pickup Locations
            </Typography>


          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2  , paddingTop: '10px' ,paddingLeft: '10px'}}>

            <Box sx={{ display: 'flex', gap: 4.5, mb: 4 }}>





              <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}  // Update the search term on change
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();  // Trigger search on Enter key
                }}
                sx={{
                  width: 180,
                  height: 40,
                  '& .MuiInputBase-root': { height: 40, fontSize: 14 },
                  '& input': { padding: '8px 12px' },
                }}
              />



              <Button
                variant="contained"
                sx={{ backgroundColor: '#B22222', width: 100, color: 'white', '&:hover': { backgroundColor: '#5A0000' } }}
                onClick={handleSearch}  // Trigger search when clicked
              >
                Search
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="secondary"
                onClick={handleRefresh}  // Trigger refresh to fetch all data
                sx={{ marginLeft: '15px' }}
              >
                <RefreshIcon />
              </Button>
            </Box>

            <Button
              variant="contained"
              sx={{ backgroundColor: 'black', color: 'white', '&:hover': { backgroundColor: '#333' } }}
              onClick={handleOpenDrawer}
            >
              Add Pickup Location
            </Button>
          </Box>


          <Grid item xs={12}>
            {loading ? (
              <CircularProgress  />
            ) : (
              <TableContainer  >
                {/*<Table stickyHeader>*/}
                  <TableHead>
                    <TableRow>
                      {['PAYER', 'CURRENCIES', 'ADDRESS', 'CITY', 'COUNTRY', 'PHONE', 'OTHER INFORMATION', 'DELETE'].map((header) => (
                        <TableCell key={header}>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 'bold'  }}>
                            {header}
                          </Typography>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pickupLocations.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} align="center">
                          No pickup locations found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      pickupLocations.map((location) => (
                        <TableRow key={location.id}>
                          <TableCell>{location.payer?.trim() || '—'}</TableCell>
                          <TableCell>{location.currencies?.trim() || '—'}</TableCell>
                          <TableCell>{location.address?.trim() || '—'}</TableCell>
                          <TableCell>{location.city?.trim() || '—'}</TableCell>
                          <TableCell>{location.country?.trim() || '—'}</TableCell>
                          <TableCell>{location.phone?.trim() || '—'}</TableCell>
                          <TableCell>{location.otherInformation?.trim() || '—'}</TableCell>
                          <TableCell>
                            <IconButton color="error" onClick={() => handleDelete(location.id)} aria-label="delete">
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                {/*</Table>*/}
              </TableContainer>
            )}
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingTop: '10px' }}>
              <TablePagination
                component="div"
                count={totalRecords}
                rowsPerPage={pagination.pageSize}
                page={pagination.pageNumber - 1} // Convert to 0-based index
                onPageChange={(e, newPage) => {
                  const newPagination = { ...pagination, pageNumber: newPage + 1 };  // 1-based index for API
                  setPagination(newPagination);  // Update pagination state
                }}
                onRowsPerPageChange={(e) => {
                  const newPageSize = e.target.value;
                  setPagination({ ...pagination, pageSize: newPageSize, pageNumber: 1 }); // Reset to first page when page size changes
                }}
                rowsPerPageOptions={[5, 10, 25]}

              />

              <AddPickupLocationDrawer
                open={isDrawerOpen}
                onClose={handleCloseDrawer}
              />
            </Box>
          </Grid>

        </Box>

      </Grid>


    </Grid>
  );
};

export default PickupLocation;
