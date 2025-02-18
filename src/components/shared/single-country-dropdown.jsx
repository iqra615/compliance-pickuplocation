'use client'
import React, { useEffect, useState } from 'react'
import { Avatar, CircularProgress, FormHelperText, TextField, Typography } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useDispatch, useSelector } from 'react-redux'
import { getAllCountryAction } from '@/redux/lookup/action'

const SingleCountrySelect = ({ label = '', selectedCountry = {}, onChange = () => {}, errorMsg = '' }) => {
  const dispatch = useDispatch()

  const [loading, setLoading] = useState(true)
  const [allCountriesData, setallCountriesData] = useState([])
  const [displayedCountries, setDisplayedCountries] = useState([]) // To display 20 countries initially
  const [page, setPage] = useState(1) // Track the current page for pagination
  const [searchQuery, setSearchQuery] = useState('') // To handle the search query
  // const [selectedCountry, setSelectedCountry] = useState(null) // Initially, no country selected

  // Fetch the countries when the component mounts
  useEffect(() => {
    dispatch(getAllCountryAction()).then(response => {
      if (response?.payload?.status == 200) {
        setallCountriesData(response?.payload?.data)
      }
      setLoading(false)
    })
  }, [dispatch])

  // Handle the loading and filtering of countries
  useEffect(() => {
    if (allCountriesData) {
      const filteredCountries = allCountriesData.filter(country =>
        country.label.toLowerCase().includes(searchQuery.toLowerCase())
      )

      // Paginate: Only load countries up to the current page
      const startIndex = (page - 1) * 20
      const newCountries = filteredCountries.slice(0, startIndex + 20)
      setDisplayedCountries(newCountries)
    }
  }, [page, searchQuery, allCountriesData])

  // Handle scrolling to load more countries (pagination)
  const handleScroll = event => {
    console.log('first console')

    const { scrollHeight, scrollTop, clientHeight } = event.target
    console.log('scrollHeight:', scrollHeight, 'scrollTop:', scrollTop, 'clientHeight:', clientHeight)

    // Modify bottomReached check with a margin for floating-point precision
    const bottomReached = scrollHeight - scrollTop <= clientHeight + 1

    if (bottomReached && displayedCountries.length < allCountriesData.length) {
      console.log('second console') // This will now trigger when the user reaches the bottom
      setPage(prevPage => prevPage + 1) // Load next 20 countries
    }
  }

  // Reset the list when a country is selected (to show all countries again)
  useEffect(() => {
    if (selectedCountry && allCountriesData) {
      // Show all countries again after a selection
      setDisplayedCountries(allCountriesData.slice(0, page * 20)) // Show more countries if page > 1
    }
  }, [selectedCountry, allCountriesData, page])

  return (
    <div>
      <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
        {label}
      </Typography>
      <Autocomplete
        size='small'
        options={displayedCountries} // Use paginated and filtered list of countries
        getOptionLabel={option => option.label}
        value={selectedCountry}
        onChange={(event, newValue) => {
          console.log(newValue, '==newValue==')
          onChange(newValue)
        }} // Update selected country
        onInputChange={(event, newInputValue) => {
          setSearchQuery(newInputValue) // Handle search input
          setPage(1) // Reset pagination on search
        }}
        ListboxProps={{
          onScroll: handleScroll, // Handle scroll for pagination
          style: { maxHeight: '300px', overflow: 'auto' } // Limit dropdown height
        }}
        renderOption={(props, option) => {
          const { key, ...otherProps } = props // Extract the key prop

          return (
            <li
              key={key}
              {...otherProps}
              className={`flex items-center mb-1 cursor-pointer ${
                selectedCountry?.id === option.id ? 'bg-gray-200' : ''
              }`} // Apply gray background if selected
            >
              <Avatar
                className='me-2 ml-2'
                src={`https://orbitco.ca/flags-iso3/${option.id}.svg`}
                alt={`${option.label} Flag`}
                sx={{ width: 24, height: 24 }}
              />
              {option.label}
              {selectedCountry?.id === option.id && ( // Show tick only on selected country
                <i style={{ color: 'blue', marginLeft: 'auto' }} className='ri-check-line mr-1'></i>
              )}
            </li>
          )
        }}
        renderInput={params => (
          <TextField
            {...params}
            variant='outlined'
            error={Boolean(errorMsg)}
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <>
                  {loading && <CircularProgress size={20} sx={{ mr: 2 }} />} {/* Loader when loading */}
                  {selectedValue?.id && (
                    <Avatar
                      src={`https://orbitco.ca/flags-iso3/${selectedValue?.id}.svg`}
                      sx={{ width: 24, height: 24, marginRight: 1 }} // Flag icon
                    />
                  )}
                </>
              )
            }}
          />
        )}
        className='mt-1'
      />
      {errorMsg && (
        <FormHelperText error>{errorMsg}</FormHelperText> // Show error message
      )}
    </div>
  )
}

export default SingleCountrySelect
