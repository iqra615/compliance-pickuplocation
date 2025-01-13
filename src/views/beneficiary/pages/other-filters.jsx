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
import SingleTransactionStatusDropDown from '@/components/shared/single-transaction-status-label-dropdown'
import SingleTransactionComplianceStatusDropDown from '@/components/shared/single-transaction-compliance-status-label-dropdown'
import SingleCountrySelect from '@/components/shared/single-country-dropdown'
import SingleCountryDropDown from '@/components/shared/single-contry-label-dropdown'

const BeneficiariesFilters = ({
  filterSelection,
  setFilterSelection,
  onRefreshClicked,
  isSearchLoading,
  onSeachClick
}) => {
  const [searchText, setSearchText] = useState('')
  const [country, setCountry] = useState(null)
  const [ComplianceStatus, setComplianceStatus] = useState('')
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
  }

  return (
    <Grid container spacing={1} sx={{ p: 2 }}>
      <Grid item xs={12} sm={2} md={3}>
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
      <Grid item xs={12} sm={3} md={3}>
        <SingleCountryDropDown
          label='Country'
          selectedState={country}
          onChange={newItem => {
            if (newItem) {
              setCountry(newItem.label)
              setFilterSelection(prev => {
                return {
                  ...prev,
                  country: newItem?.id
                }
              })
            } else {
              setCountry('')
              setFilterSelection(prev => {
                return {
                  ...prev,
                  country: ''
                }
              })
            }
          }}
        />
      </Grid>
      <Grid item xs={12} sm={3} md={3}>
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
      <Grid item xs={12} sm={4} md={3}>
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
              setCountry('')
              setComplianceStatus('')
              onRefreshClicked()
            }}
            sx={{ marginLeft: '15px' }}
          >
            <RefreshIcon />
          </Button>
        </Box>
      </Grid>

      {/* <Grid item xs={12} sm={3}></Grid> */}
    </Grid>
  )
}

export default BeneficiariesFilters
