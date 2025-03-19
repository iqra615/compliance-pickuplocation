'use client'
import React, { useEffect, useState } from 'react'
import { Avatar, CircularProgress, FormHelperText, InputAdornment, TextField, Typography } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useDispatch, useSelector } from 'react-redux'
import ArrowDown from '@assets/icons/svgs/arrow-down.svg'
import { getAllStatesByCountryAction } from '@/redux/lookup/action'
const ProvinceListBasedCountryCodeDropdown = ({
  label = '',
  selectedProvinceTitle = '',
  selectedProvinceCode = '',
  countryCode = '',
  onChange = () => {},
  errorMsg = '',
  isMandatory = true
}) => {
  const dispatch = useDispatch()
  const [allProvinceData, setAllProvinceData] = useState(false)
  const [open, setOpen] = useState(false)

  const [loading, setLoading] = useState(true)
  const [displayedData, setDisplayedData] = useState([])
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedValue, setSelectedValue] = useState(null)

  useEffect(() => {
    if (countryCode) {
      dispatch(getAllStatesByCountryAction(countryCode)).then(response => {
        if (response?.payload?.status == 200) {
          const data = response?.payload?.data
          setAllProvinceData(data)
        }
        setLoading(false)
      })
    }
  }, [dispatch, countryCode])

  // useEffect(() => {
  //   if (allProvinceData) {
  //     const filteredData = allProvinceData.filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
  //     const newData = filteredData ? filteredData : allProvinceData
  //     setDisplayedData(allProvinceData)
  //   }
  // }, [page, searchQuery, allProvinceData])

  useEffect(() => {
    if (allProvinceData) {
      const filteredData = allProvinceData.filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
      const newData = filteredData
      setDisplayedData(newData)
    }
  }, [searchQuery, allProvinceData])

  useEffect(() => {
    if (selectedProvinceTitle && allProvinceData) {
      const curVal = allProvinceData.filter(cntry => cntry.title.toLowerCase() == selectedProvinceTitle.toLowerCase())
      setSelectedValue(curVal.length > 0 ? curVal[0] : null)
      const filteredData = allProvinceData.filter(cntry => !curVal.some(selected => selected.title === cntry.title))
      const newData = curVal.length > 0 ? [curVal[0], ...filteredData] : filteredData
      setDisplayedData(newData)
    } else {
      setSelectedValue(null)
    }
  }, [selectedProvinceTitle, allProvinceData])

  // useEffect(() => {
  //   if ((selectedProvinceCode || selectedProvinceTitle) && allProvinceData) {
  //     const curVal = allProvinceData.find(
  //       item => item.title == selectedProvinceTitle || item.id == selectedProvinceCode
  //     )
  //     let newData = null
  //     if (curVal) {
  //       setSelectedValue(curVal)
  //       const filterdData = allProvinceData.filter(item => item.id == curVal?.id)
  //       newData = [curVal, ...filterdData]
  //     } else {
  //       newData = allProvinceData
  //       setSelectedValue(null)
  //     }
  //     setDisplayedData(newData)
  //   } else {
  //     setSelectedValue(null)
  //   }
  // }, [selectedProvinceCode, selectedProvinceTitle, allProvinceData])

  return (
    <div>
      <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
        {label} {isMandatory && <span style={{ color: 'red' }}> *</span>}
      </Typography>
      <Autocomplete
        size='small'
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        options={displayedData}
        getOptionLabel={option => option.title}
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
            <>
              <li
                key={key}
                {...otherProps}
                style={{ padding: '2px', paddingLeft: '8px' }}
                className={`flex items-center mb-1 cursor-pointer ${
                  selectedValue?.id === option.id ? 'bg-gray-200' : ''
                }`}
              >
                {option.title}
                {selectedValue?.id === option.id && (
                  <i style={{ color: 'blue', marginLeft: 'auto' }} className='ri-check-line mr-1'></i>
                )}
              </li>
            </>
          )
        }}
        renderInput={params => (
          <TextField
            {...params}
            error={Boolean(errorMsg)}
            variant='outlined'
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <>
                  {loading && <CircularProgress size={20} sx={{ mr: 2 }} />}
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
                      onClick={() => setOpen(prevOpen => !prevOpen)}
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

export default ProvinceListBasedCountryCodeDropdown
