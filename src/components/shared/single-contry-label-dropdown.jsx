'use client'
import React, { useEffect, useState } from 'react'
import { Avatar, CircularProgress, FormHelperText, TextField, Typography } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useDispatch } from 'react-redux'
import { STATUSCODE } from '@/utils/status-codes'
import { getAllTransactionStatusAction } from '@/redux/transaction/action'
import { getAllCountryAction } from '@/redux/lookup/action'

const SingleCountryDropDown = ({
  label = '',
  selectedState = '',
  onChange = () => {},
  errorMsg = '',
  isMandatory = true
}) => {
  const dispatch = useDispatch()

  const [loading, setLoading] = useState(true)
  const [statesData, setStatesData] = useState([])
  const [displayedValues, setDisplayedValues] = useState([])
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedValue, setSelectedValue] = useState(null)

  // Fetch the states when the component mounts
  useEffect(() => {
    dispatch(getAllCountryAction())
      .then(response => {
        console.log(response, '====Response===')
        if (response?.payload?.status === STATUSCODE.SUCCESS) {
          setStatesData(response?.payload?.data)
        }
        setLoading(false)
      })
      .catch(error => {
        setLoading(false)
      })
  }, [dispatch])

  // Handle the loading and filtering of states
  useEffect(() => {
    if (statesData) {
      const filteredData = statesData.filter(state => state.label.toLowerCase().includes(searchQuery.toLowerCase()))

      // Paginate: Only load states up to the current page
      const startIndex = (page - 1) * 20
      const newData = filteredData.slice(0, startIndex + 20)
      setDisplayedValues(newData)
    }
  }, [page, searchQuery, statesData])

  // Handle scrolling to load more states (pagination)
  const handleScroll = event => {
    const { scrollHeight, scrollTop, clientHeight } = event.target
    const bottomReached = scrollHeight - scrollTop <= clientHeight + 1

    if (bottomReached && displayedValues.length < statesData.length) {
      setPage(prevPage => prevPage + 1) // Load next 20 states
    }
  }

  // Reset the list when a state is selected (to show all states again)
  useEffect(() => {
    if (selectedState && statesData) {
      const curVal = statesData.filter(state => state.label.toLowerCase().includes(selectedState.toLowerCase()))
      setSelectedValue(curVal.length > 0 ? curVal[0] : null)
      const filteredData = statesData.filter(state => !curVal.some(selected => selected.label === state.label))
      const newData = curVal.length > 0 ? [curVal[0], ...filteredData] : filteredData
      setDisplayedValues(newData.slice(0, page * 20)) // Show more states if page > 1
    }
  }, [selectedState, statesData, page])

  console.log('Displayed', displayedValues, 'selectedValue', selectedValue, 'slectedState', selectedState)
  return (
    <div>
      <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
        {label}
        {isMandatory && <span style={{ color: 'red' }}> *</span>}
      </Typography>
      <Autocomplete
        size='small'
        options={displayedValues}
        getOptionLabel={option => option.label}
        value={selectedValue}
        onChange={(event, newValue) => {
          setSelectedValue(newValue)
          onChange(newValue)
        }}
        onInputChange={(event, newInputValue) => {
          setSearchQuery(newInputValue)
          setPage(1)
        }}
        ListboxProps={{
          onScroll: handleScroll,
          style: { maxHeight: '300px', overflow: 'auto' }
        }}
        renderOption={(props, option) => {
          const { key, ...otherProps } = props
          return (
            <li
              key={key}
              {...otherProps}
              className={`flex items-center mb-1 cursor-pointer ${
                selectedValue?.id === option.id ? 'bg-gray-200' : ''
              }`}
            >
              <Avatar
                className='me-2 ml-2'
                src={`https://orbitco.ca/flags-iso3/${option.id}.svg`}
                alt={`${option.label} Flag`}
                sx={{ width: 24, height: 24 }}
              />
              {option.label}
              {selectedValue?.id === option.id && (
                <i style={{ color: 'blue', marginLeft: 'auto' }} className='ri-check-line mr-1'></i>
              )}
            </li>
          )
        }}
        renderInput={params => (
          <TextField
            {...params}
            placeholder={label}
            variant='outlined'
            error={Boolean(errorMsg)}
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <>
                  {loading && <CircularProgress size={20} sx={{ mr: 2 }} />}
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
      {errorMsg && <FormHelperText error>{errorMsg}</FormHelperText>}
    </div>
  )
}

export default SingleCountryDropDown
