import axiosInstance from '@/utils/axiosInstance'

// Service to get all Pickup Locations
export const getAllPickupLocations = data => {
  const { requestObj } = data
  const queryParams = new URLSearchParams(requestObj).toString()

  return axiosInstance
    .get(`lookup/api/pickupLocations?${queryParams}`)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}



// Service to add a new Pickup Location
export const addPickupLocation = (payload) => {
  return axiosInstance
    .post('lookup/api/pickupLocations/addLocation', payload)  // Verify the endpoint URL
    .then((res) => res)  // Return the response directly
    .catch((err) => {
      console.error('Error adding pickup location:', err);
      return err?.response;  // Make sure error handling works
    });
};




// Service to update Pickup Location
export const updatePickupLocation = payload => {
  return axiosInstance
    .put(`lookup/pickupLocation/api/update/${payload.id}`, payload)
    .then(res => {
      return res
    })
    .catch(err => {
      return err?.response
    })
}



// Service to delete a Pickup Location
export const deletePickupLocation = (id) => {
  return axiosInstance
    .delete('lookup/api/pickupLocations', {
      data: { id }, // Send the id in the request body
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    })
    .then((res) => {
      return res;
    })
    .catch((err) => {
      console.error('Error deleting pickup location:', err);
      return err?.response;
    });
};
