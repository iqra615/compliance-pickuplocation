import { getAllPickupLocations, deletePickupLocation, addPickupLocation } from '@/redux/pickuplocation/service';
import toast from 'react-hot-toast';
import { createAsyncThunk } from '@reduxjs/toolkit';

// Action to fetch all pickup locations
export const getAllPickupLocationsAction = createAsyncThunk(
  'pickuplocation/getAllPickupLocations',
  async (data, { dispatch, getState, rejectWithValue }) => {
    const res = await getAllPickupLocations(data);
    if (res.status === 200) {
      return res;
    } else {
      if (res && res.data && res.data?.message) {
        toast.error(res.data.message);
        return rejectWithValue({ ...res.data.message });
      } else {
        toast.error('Something Went Wrong!');
        return rejectWithValue('Something Went Wrong!');
      }
    }
  }
);

// Action to delete a Pickup Location
export const deletePickupLocationAction = createAsyncThunk(
  'pickuplocation/deletePickupLocation',
  async (id, { rejectWithValue }) => {
    try {
      const response = await deletePickupLocation(id); // Calls the service
      if (response.status === 200) {
        toast.success('Pickup Location Deleted Successfully!');
        return { id }; // Return the id to remove the location from the state
      } else {
        toast.error('Failed to delete pickup location');
        return rejectWithValue('Failed to delete pickup location');
      }
    } catch (error) {
      toast.error(error.message || 'Error deleting pickup location');
      return rejectWithValue(error.message || 'Failed to delete pickup location');
    }
  }
);


// Action to add a new Pickup Location
export const addPickupLocationAction = createAsyncThunk(
  'pickuplocation/addPickupLocation',
  async (data, { rejectWithValue }) => {
    try {
      const response = await addPickupLocation(data); // Call the service to add the location

      if (response.status === 200) {
        return response.data; // Return the response data on success
      } else {
        // If status is not 200, treat it as an API error
        throw new Error('Failed to add pickup location'); // Throw an error if response status isn't 200
      }
    } catch (error) {
      // Handle both network errors and non-200 API responses
      toast.error(error.message || 'Failed to add pickup location');
      return rejectWithValue(error.message || 'Failed to add pickup location');
    }
  }
);



// Action to fetch full details of a pickup location by ID
export const findPickupLocationFullDetailByIdAction = createAsyncThunk(
  'pickuplocation/getFullDetailsById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getPickupLocationDetails(id);  // Assume this is your service call
      if (response.status === 200) {
        return response.data;  // Return the details data
      } else {
        toast.error('Failed to fetch pickup location details');
        return rejectWithValue('Failed to fetch pickup location details');
      }
    } catch (error) {
      return rejectWithValue(error.message || 'Error fetching pickup location details');
    }
  }
);


