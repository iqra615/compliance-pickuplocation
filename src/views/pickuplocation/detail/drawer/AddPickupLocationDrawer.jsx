'use client'

import React, { useState } from 'react';
import { Drawer, IconButton, Typography, TextField, Button, Grid, MenuItem, Select, Box, FormControl, InputLabel } from '@mui/material';
import CloseIcon from '@assets/icons/svgs/close.svg';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
 import { addPickupLocationAction } from '@/redux/pickuplocation/action';  // Correct import


const AddPickupLocationDrawer = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    payer: '',
    city: '',
    country: '',
    payoutCurrencies: '',
    phone: '',
    address: '',
    otherInformation: ''
  });

  const dispatch = useDispatch();

  // Handle input changes in form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      payer: formData.payer,
      city: formData.city,
      country: formData.country,
      countryTitle: formData.country,
      payoutCurrencies: formData.payoutCurrencies,
      phone: formData.phone,
      address: formData.address,
      otherInformation: formData.otherInformation,
    };

    try {
      await dispatch(addPickupLocationAction(payload)).unwrap();  // Dispatch the action and await the result
      setFormData({
        payer: '',
        city: '',
        country: '',
        payoutCurrencies: '',
        phone: '',
        address: '',
        otherInformation: '',
      });
      onClose();  // Close the drawer after success
      toast.success('Pickup Location Added Successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to add pickup location');
    }
  };



  return (
    <Drawer
      open={open}
      anchor="right"
      variant="temporary"
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width: '30%',
          p: 3,
        },
      }}
    >
      <Box>
        <div className="flex items-center justify-between mb-4">
          <Typography variant="h6" className="font-semibold">
            Add Pickup Location
          </Typography>
          <IconButton size="small" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>

        {/* Form inside the drawer */}
        <form onSubmit={handleSubmit}>
          <Grid container spacing={10}>


            {/* Payer */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Payer"
                name="payer"
                value={formData.payer}
                onChange={handleInputChange}
                required
                InputLabelProps={{
                  shrink: true,
                  required: true,
                  style: { color: 'black' },
                }}
                sx={{
                  '& .MuiInputLabel-asterisk': {
                    color: 'red',
                  },
                }}
              />
            </Grid>


            {/* City */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="City"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
                InputLabelProps={{
                  shrink: true,
                  required: true,
                  style: { color: 'black' },
                }}
                sx={{
                  '& .MuiInputLabel-asterisk': {
                    color: 'red',
                  },
                }}
              />
            </Grid>


            {/* Country */}
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel
                  htmlFor="country"
                  shrink
                  style={{ color: 'black' }}
                >
                  Country
                </InputLabel>
                <Select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  displayEmpty
                  required
                  IconComponent={(props) => <ArrowDropDownIcon {...props} />}
                  sx={{
                    '& .MuiInputLabel-asterisk': {
                      color: 'red',
                    },
                  }}
                >
                  <MenuItem value="USA">USA</MenuItem>
                  <MenuItem value="Canada">Canada</MenuItem>
                  <MenuItem value="UK">UK</MenuItem>
                  <MenuItem value="India">India</MenuItem>
                  <MenuItem value="Australia">Australia</MenuItem>
                </Select>
              </FormControl>
            </Grid>



            {/* payoutCurrencies */}
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel htmlFor="payoutCurrencies" shrink style={{ color: 'black' }}>
                  Payout Currency
                </InputLabel>
                <Select
                  id="payoutCurrencies"
                  name="payoutCurrencies"
                  value={formData.payoutCurrencies}
                  onChange={handleInputChange}
                  displayEmpty
                  required
                  sx={{
                    '& .MuiInputLabel-asterisk': {
                      color: 'red',
                    },
                  }}
                >
                  <MenuItem value="USD">USD</MenuItem>
                  <MenuItem value="EUR">EUR</MenuItem>
                  <MenuItem value="GBP">GBP</MenuItem>
                  <MenuItem value="INR">INR</MenuItem>
                </Select>
              </FormControl>
            </Grid>


            {/* Phone Number */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Phone Number"
                name="phone"  // Correctly map this to your form state
                value={formData.phone}  // Ensure the state value is properly linked
                onChange={handleInputChange}  // Handle state change
                required
                InputLabelProps={{
                  shrink: true,
                  required: true,
                  style: { color: 'black' },  // Label text color set to black
                }}
                sx={{
                  '& .MuiInputLabel-asterisk': {
                    color: 'red', // Make the asterisk red
                  },
                }}
              />
            </Grid>



            {/* Address */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                InputLabelProps={{
                  shrink: true,
                  required: true,
                  style: { color: 'black' }, // Keep label color black
                }}
                sx={{
                  '& .MuiInputLabel-asterisk': {
                    color: 'red',
                  },
                }}
              />
            </Grid>


            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Other Information"
                name="otherInformation"
                value={formData.otherInformation}
                onChange={handleInputChange}
                required
                InputLabelProps={{
                  shrink: true,
                  required: true,
                  style: { color: 'black' },
                }}
                sx={{
                  '& .MuiInputLabel-asterisk': {
                    color: 'red',
                  },
                }}
              />
            </Grid>


            {/* Submit Button */}
            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="primary" fullWidth>
                Add Pickup Location
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Drawer>
  );
};

export default AddPickupLocationDrawer;
