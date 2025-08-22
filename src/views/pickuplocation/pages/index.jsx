'use client'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material';
import PickupLocationFilter from './filter'; // Import the filter component

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getAllPickupLocationsAction } from '@/redux/pickuplocation/action'; // Action to fetch data
import PickupLocationTable from '../table'; // Table component for Pickup Locations

const AllPickupLocation = ({ isDashboardView = false }) => {
  const [pickupLocations, setPickupLocations] = useState([]); // State for storing fetched data
  const [isLoading, setIsLoading] = useState(false); // Loading state
  const [isAllLoading, setIsAllLoading] = useState(false); // All data loading state
  const [searchText, setSearchText] = useState(''); // State for search input
  const [filterSelection, setFilterSelection] = useState({
    text: '',
    complianceStatus: isDashboardView ? 'Pending' : ''
  });
  const [totalRecords, setTotalRecords] = useState(0); // Total records for pagination
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: isDashboardView ? 5 : 10
  });

  const [isSearchLoading, setIsSearchLoading] = useState(false); // Search loading state

  const dispatch = useDispatch();

  // Refresh button handler
  const handleRefershBtn = () => {
    setPickupLocations([]);
    setTotalRecords(0);
    setFilterSelection({
      text: '',
      complianceStatus: ''
    });
    setSearchText('');
    setPagination({
      pageNumber: 1,
      pageSize: 10
    });
  };

  // Fetch data based on pagination, filter, and search text
  const fetchData = async (text = '', filterSelection = {}, pagination) => {
    setIsLoading(true);
    const { pageNumber, pageSize } = pagination;

    const payload = {
      page: pageNumber,
      pageSize,
      text,
      complianceStatus: filterSelection.complianceStatus
    };

    if (!payload.complianceStatus) {
      delete payload.complianceStatus;
    }

    // Fetch data using Redux action
    let response = await dispatch(getAllPickupLocationsAction({ requestObj: payload }));

    if (response?.payload?.status === 200) {
      const { records, totalRecords } = response?.payload?.data;
      setPickupLocations(records);  // Update the state with the fetched data
      setTotalRecords(totalRecords); // Set total records for pagination
    }
    setIsLoading(false);
    setIsSearchLoading(false);
  };

  // Handle search click
  const handleSearch = async (text) => {
    setIsSearchLoading(true);
    setSearchText(text);
    setPickupLocations([]); // Clear existing locations before the search
    setPagination({
      pageNumber: 1,
      pageSize: 10
    });
    fetchData(text, filterSelection, pagination); // Fetch data with the new search text
  };

  // Trigger fetchData when searchText or pagination changes
  useEffect(() => {
    fetchData(searchText, filterSelection, pagination); // Fetch data whenever searchText or pagination changes
  }, [searchText, pagination]);

  // Handle pagination changes
  const onPagination = (paging) => {
    setPagination(paging); // Update pagination state
  };

  return (
    <Card className="bs-full">
      {isDashboardView && (
        <CardHeader
          title={
            <Typography variant="h6" sx={{ color: 'black' }}>
              Pending Pickup Locations
            </Typography>
          }
          sx={{
            backgroundColor: '#F3F4F6',
            padding: '16px'
          }}
        />
      )}
      <Divider />
      <CardContent sx={{ padding: '0px' }}>
        <Grid container>
          {!isDashboardView && (
            <PickupLocationFilter
              onRefreshCilcked={handleRefershBtn}
              isSearchLoading={isSearchLoading}
              onSeachClick={handleSearch} // Pass handleSearch to the filter
              filterSelection={filterSelection}
              setFilterSelection={setFilterSelection}
            />
          )}
          {isAllLoading ? (
            <Grid item xs={12} sm={12} display="flex" justifyContent="center" alignItems="center">
              <CircularProgress size={24} sx={{ mt: 3 }} />
            </Grid>
          ) : (
            <Grid item xs={12} sm={12}>
              <PickupLocationTable
                isDashboardView={isDashboardView}
                data={pickupLocations}
                totalRecords={totalRecords}
                pagination={pagination}
                onPagination={onPagination}
              />
            </Grid>
          )}
          <Grid item xs={12} sm={12}></Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default AllPickupLocation;
