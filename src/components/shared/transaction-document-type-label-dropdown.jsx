'use client'
import React, { useEffect, useState } from 'react'
import { Avatar, CircularProgress, FormHelperText, InputAdornment, TextField, Typography } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useDispatch } from 'react-redux'

import ArrowDown from '@assets/icons/svgs/arrow-down.svg'
import { getAllTransactionsDocumentTypesAction } from '@/redux/transaction/action'

const TransactionsDocumentTypeLabelSelect = ({
  country = '',
  label = '',
  selectedDocumentType = '',
  onChange = () => {},
  errorMsg = '',
  isMandatory = true
}) => {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)

  const [loading, setLoading] = useState(true)
  const [documentTypesData, setDocumentTypesData] = useState([]) // Hold API response data
  const [displayedDocumentTypes, setDisplayedDocumentTypes] = useState([]) // To display 20 document types initially
  const [page, setPage] = useState(1) // Track the current page for pagination
  const [searchQuery, setSearchQuery] = useState('') // To handle the search query
  const [selectedValue, setSelectedValue] = useState(null)
  // Fetch the document types when the component mounts
  useEffect(() => {
    dispatch(getAllTransactionsDocumentTypesAction())
      .then(response => {
        if (response?.payload?.status == 200) {
          setDocumentTypesData(response?.payload?.data)
        }
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching document types:', error)
        setLoading(false) // Ensure loading is set to false on error
      })
  }, [country, dispatch])

  // Handle loading and filtering of document types
  useEffect(() => {
    if (documentTypesData.length) {
      const filteredDocumentTypes = documentTypesData.filter(docType =>
        docType.label.toLowerCase().includes(searchQuery.toLowerCase())
      )

      // Paginate: Only load document types up to the current page
      const startIndex = (page - 1) * 20
      const newDocumentTypes = filteredDocumentTypes.slice(0, startIndex + 20)
      setDisplayedDocumentTypes(newDocumentTypes)
    }
  }, [page, searchQuery, documentTypesData])

  // Handle scrolling to load more document types (pagination)
  const handleScroll = event => {
    const { scrollHeight, scrollTop, clientHeight } = event.target
    const bottomReached = scrollHeight - scrollTop <= clientHeight + 1

    if (bottomReached && displayedDocumentTypes.length < documentTypesData.length) {
      setPage(prevPage => prevPage + 1) // Load next 20 document types
    }
  }

  // Reset the list when a document type is selected (to show all again)
  useEffect(() => {
    if (selectedDocumentType && documentTypesData.length) {
      const curVal = documentTypesData.filter(type =>
        type.label.toLowerCase().includes(selectedDocumentType.toLowerCase())
      )
      setSelectedValue(curVal.length > 0 ? curVal[0] : null)

      // Remove curVal from allCountriesData
      const filterdData = documentTypesData.filter(type => !curVal.some(selected => selected.label === type.label))

      // Prepend curVal to the filtered list
      const newData = curVal.length > 0 ? [curVal[0], ...filterdData] : filterdData

      // Show all document types again after a selection
      setDisplayedDocumentTypes(newData.slice(0, page * 20)) // Show more document types if page > 1
    } else {
      setSelectedValue(null)
    }
  }, [selectedDocumentType, documentTypesData, page])

  return (
    <div>
      <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
        {label}
        {isMandatory && <span style={{ color: 'red' }}> *</span>}
      </Typography>
      <Autocomplete
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        size='small'
        options={displayedDocumentTypes} // Use paginated and filtered list of document types
        getOptionLabel={option => option.label} // Assuming the document types have a "label" property
        value={selectedValue}
        onChange={(event, newValue) => {
          setSelectedValue(newValue)
          onChange(newValue)
        }}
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
                selectedValue?.id === option.id ? 'bg-gray-200' : ''
              }`} // Apply gray background if selected
            >
              <Avatar
                className='me-2 ml-2'
                src={'v'} // Optionally, replace with an image if needed
                alt={`${option.label}`} // Update for document type
                sx={{ width: 24, height: 24 }} // Adjust size as needed
              />
              {option.label}
              {selectedValue?.id === option.id && ( // Show tick only on selected document type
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
                  {params.InputProps.startAdornment}
                </>
              ),
              endAdornment: (
                <>
                  {!selectedValue && (
                    <InputAdornment
                      position='end'
                      style={{
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        marginRight: '-35px'
                      }}
                      onClick={() => setOpen(prevOpen => !prevOpen)} // Toggle open state when clicking the arrow
                    >
                      {/* <ArrowDown width='20px' /> */}
                    </InputAdornment>
                  )}
                  {params.InputProps.endAdornment}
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

export default TransactionsDocumentTypeLabelSelect
