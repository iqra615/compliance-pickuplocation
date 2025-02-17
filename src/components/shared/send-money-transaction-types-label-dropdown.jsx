'use client'
import React, { useEffect, useState } from 'react'
import {
  Avatar,
  CircularProgress,
  FormHelperText,
  MenuItem,
  Select,
  Typography,
  InputLabel,
  FormControl
} from '@mui/material'
import { useDispatch } from 'react-redux'
import { STATUSCODE } from '@/utils/status-codes'
import { getAllTransactionTypesAction } from '@/redux/transaction/action'

const SendMoneySingleTransactionTypeDropdown = ({
  label = '',
  selectedState = '',
  onChange = () => {},
  errorMsg = '',
  isMandatory = true
}) => {
  const dispatch = useDispatch()

  const [loading, setLoading] = useState(false)
  const [statesData, setStatesData] = useState([
    {
      id: 'SEND_CASH_PICKUP',
      text: 'Cash Pickup'
    },
    {
      id: 'SEND_BANK_TRANSFER',
      text: 'Bank Transfer'
    }
  ])
  const [selectedValue, setSelectedValue] = useState(null)

  useEffect(() => {
    if (selectedState && statesData) {
      const curVal = statesData.filter(
        state =>
          state.text.toLowerCase().includes(selectedState.toLowerCase()) ||
          state.id.toLowerCase().includes(selectedState.toLowerCase())
      )
      setSelectedValue(curVal.length > 0 ? curVal[0] : null)
    }
  }, [selectedState, statesData])

  return (
    <div>
      <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
        {label}
        {isMandatory && <span style={{ color: 'red' }}> *</span>}
      </Typography>
      <FormControl fullWidth size='small' error={Boolean(errorMsg)}>
        <Select
          value={selectedValue ? selectedValue.id : ''}
          onChange={event => {
            const selected = statesData.find(option => option.id === event.target.value)
            setSelectedValue(selected)
            onChange(selected) // Passing the whole object to onChange
          }}
          renderValue={selected => {
            const selectedOption = statesData.find(option => option.id === selected)
            return selectedOption ? selectedOption.text : ''
          }}
        >
          {statesData.map(option => (
            <MenuItem key={option.id} value={option.id}>
              {option.text}
            </MenuItem>
          ))}
        </Select>
        {errorMsg && <FormHelperText>{errorMsg}</FormHelperText>}
      </FormControl>
    </div>
  )
}

export default SendMoneySingleTransactionTypeDropdown
