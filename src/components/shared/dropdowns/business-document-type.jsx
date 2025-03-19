'use client'
import React, { useEffect, useState } from 'react'
import { Avatar, CircularProgress, FormHelperText, InputAdornment, TextField, Typography } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useDispatch } from 'react-redux'
import ArrowDown from '@assets/icons/svgs/arrow-down.svg'
import { getAllBusinessDocumentByCountryCodeAction } from '@/redux/lookup/action'

const BusinessDocumentTypeDropdown = ({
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
  const [documentTypesData, setDocumentTypesData] = useState([])
  const [displayedDocumentTypes, setDisplayedDocumentTypes] = useState([])
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedValue, setSelectedValue] = useState(null)
  useEffect(() => {
    dispatch(getAllBusinessDocumentByCountryCodeAction())
      .then(response => {
        if (response?.payload?.status == 200) {
          setDocumentTypesData(response?.payload?.data)
        }
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching document types:', error)
        setLoading(false)
      })
  }, [country, dispatch])

  useEffect(() => {
    if (documentTypesData.length) {
      const filteredDocumentTypes = documentTypesData.filter(docType =>
        docType.label.toLowerCase().includes(searchQuery.toLowerCase())
      )

      const startIndex = (page - 1) * 20
      const newDocumentTypes = filteredDocumentTypes.slice(0, startIndex + 20)
      setDisplayedDocumentTypes(newDocumentTypes)
    }
  }, [page, searchQuery, documentTypesData])

  useEffect(() => {
    if (selectedDocumentType && documentTypesData.length) {
      const curVal = documentTypesData.filter(type => type.label.toLowerCase() == selectedDocumentType.toLowerCase())
      setSelectedValue(curVal.length > 0 ? curVal[0] : null)

      const filterdData = documentTypesData.filter(type => !curVal.some(selected => selected.label === type.label))

      const newData = curVal.length > 0 ? [curVal[0], ...filterdData] : filterdData
      setDisplayedDocumentTypes(newData.slice(0, page * 20))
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
        options={displayedDocumentTypes}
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
          onScroll: () => {},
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
                      <ArrowDown width='20px' />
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
      {errorMsg && <FormHelperText error>{errorMsg}</FormHelperText>}
    </div>
  )
}

export default BusinessDocumentTypeDropdown
