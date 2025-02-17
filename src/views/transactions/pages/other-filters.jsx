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
import SendMoneySingleTransactionTypeDropdown from '@/components/shared/send-money-transaction-types-label-dropdown'
import { TransactionTypeEnum } from '@/utils/enums/enums'

const TransactionFilters = ({
  filterSelection,
  setFilterSelection,
  onRefreshClicked,
  isSearchLoading,
  onSeachClick,
  transactionType
}) => {
  const [searchText, setSearchText] = useState('')
  const [trasactionTypeState, setTransacionTypeState] = useState(transactionType)
  const [transactionComplianceStatus, setTransactionComplianceStatus] = useState('')
  const [transactionStatus, setTransactionStatus] = useState('')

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
    // Only allow digits 0-9
    // if (/^[0-9]*$/.test(value)) {
    // }
  }

  const handleFromDateChange = date => {
    setFilterSelection(prev => ({
      ...prev,
      fromDate: date,
      toDate: prev.toDate && date > prev.toDate ? null : prev.toDate // Reset `toDate` if it's before the new `fromDate`
    }))
  }

  const handleToDateChange = date => {
    setFilterSelection(prev => ({
      ...prev,
      toDate: date
    }))
  }
  return (
    <Grid container spacing={1} sx={{ p: 2 }}>
      {transactionType == TransactionTypeEnum.SEND_BANK_TRANSFER && (
        <Grid item xs={12} sm={2} md={2}>
          <SendMoneySingleTransactionTypeDropdown
            isMandatory={false}
            label='Transaction Type'
            selectedState={trasactionTypeState}
            onChange={newItem => {
              if (newItem) {
                setTransacionTypeState(newItem.text)
                setFilterSelection(prev => {
                  return {
                    ...prev,
                    transactionType: newItem?.id
                  }
                })
              } else {
                setTransacionTypeState('')
                setFilterSelection(prev => {
                  return {
                    ...prev,
                    transactionType: ''
                  }
                })
              }
            }}
          />
        </Grid>
      )}
      {!transactionType && (
        <Grid item xs={12} sm={2} md={2}>
          <SingleTransactionTypeDropdown
            isMandatory={false}
            label='Transaction Type'
            selectedState={trasactionTypeState}
            onChange={newItem => {
              if (newItem) {
                setTransacionTypeState(newItem.text)
                setFilterSelection(prev => {
                  return {
                    ...prev,
                    transactionType: newItem?.id
                  }
                })
              } else {
                setTransacionTypeState('')
                setFilterSelection(prev => {
                  return {
                    ...prev,
                    transactionType: ''
                  }
                })
              }
            }}
          />
        </Grid>
      )}
      {/* <Grid item xs={12} sm={2} md={1.7}>
        <SingleTransactionStatusDropDown
          label='Transaction Status'
          isMandatory={false}
          selectedState={transactionStatus}
          onChange={newItem => {
            if (newItem) {
              setTransactionStatus(newItem.text)
              setFilterSelection(prev => {
                return {
                  ...prev,
                  transactionStatus: newItem?.id
                }
              })
            } else {
              setTransactionStatus('')
              setFilterSelection(prev => {
                return {
                  ...prev,
                  transactionStatus: ''
                }
              })
            }
          }}
        />
      </Grid> */}
      <Grid item xs={12} sm={2} md={2}>
        <SingleTransactionComplianceStatusDropDown
          label='Compliance Status'
          isMandatory={false}
          selectedState={transactionComplianceStatus}
          onChange={newItem => {
            if (newItem) {
              setTransactionComplianceStatus(newItem.text)
              setFilterSelection(prev => {
                return {
                  ...prev,
                  complianceStatus: newItem?.id
                }
              })
            } else {
              setTransactionComplianceStatus('')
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
      <Grid item xs={12} sm={3} md={2}>
        <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
          From Date
        </Typography>
        <AppReactDatepicker
          showMonthDropdown
          showYearDropdown
          selected={filterSelection.fromDate}
          dropdownMode='select'
          onChange={handleFromDateChange}
          placeholderText='MM/DD/YYYY'
          customInput={<TextField fullWidth size='small' />}
          yearDropdownItemNumber={100}
        />
      </Grid>
      <Grid item xs={12} sm={3} md={2}>
        <Typography variant='body2' sx={{ mb: 1, color: 'black' }}>
          To Date
        </Typography>
        <AppReactDatepicker
          showMonthDropdown
          showYearDropdown
          selected={filterSelection.toDate}
          dropdownMode='select'
          onChange={handleToDateChange}
          placeholderText='MM/DD/YYYY'
          customInput={<TextField fullWidth size='small' />}
          yearDropdownItemNumber={100}
          minDate={filterSelection.fromDate} // Disable dates before `fromDate`
        />
      </Grid>
      <Grid item xs={12} sm={3} md={2}>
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
      <Grid item xs={12} sm={4} md={2}>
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
              setTransacionTypeState('')
              setTransactionStatus('')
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

export default TransactionFilters
