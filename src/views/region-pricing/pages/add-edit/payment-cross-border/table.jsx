import React, { useCallback, useState } from 'react'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

const columns = [
  { key: 'currencyPair', label: 'Currency Pair', type: 'text' },
  { key: 'baseCountry', label: 'Base Country', type: 'text' },
  { key: 'targetCountry', label: 'Target Country', type: 'text' },
  { key: 'serviceProvider', label: 'Service Provider', type: 'text' },
  { key: 'vertical', label: 'Vertical', type: 'text' },
  { key: 'city', label: 'City', type: 'text' },
  { key: 'type', label: 'Type', type: 'select', options: ['Cash Pickup', 'Bank Transfer'] },
  { key: 'riskPipRate', label: 'Risk Pip Rate', type: 'text' },
  { key: 'sendingCost', label: 'Sending Cost', type: 'text' },
  { key: 'sendingPipRate', label: 'Sending Pip Rate', type: 'text' },
  { key: 'minSendingFee', label: 'Min Sending Fee', type: 'text' },
  { key: 'conversionPipRate', label: 'Conversion Pip Rate', type: 'text' },
  { key: 'specialRate', label: 'Special Rate', type: 'text' },
  { key: 'minSend', label: 'Min Send', type: 'text' },
  { key: 'maxSend', label: 'Max Send', type: 'text' },
  { key: 'mappedAccount', label: 'Mapped Account', type: 'select', options: ['Account 1', 'Account 2'] }
]

const defaultRow = Object.fromEntries(columns.map(({ key, type }) => [key, type === 'select' ? '' : '']))

export default function RegionPricingPaymentCrossBorderTable() {
  const [rows, setRows] = useState([{ defaultRow }])

  const handleChange = useCallback((index, key, value) => {
    setRows(prevRows => {
      const newRows = [...prevRows]
      newRows[index] = { ...newRows[index], [key]: value }
      return newRows
    })
  }, [])

  const handleAddRow = useCallback(() => {
    setRows(prevRows => [...prevRows, { ...defaultRow }])
  }, [])

  const handleDeleteRow = useCallback(index => {
    setRows(prevRows => prevRows.filter((_, i) => i !== index))
  }, [])

  return (
    <TableContainer component={Paper} sx={{ margin: 'auto', boxShadow: 3 }}>
      <Table size='small' sx={{ fontSize: '0.85rem' }}>
        <TableHead>
          <TableRow>
            {columns.map(({ key, label }) => (
              <TableCell key={key} sx={{ fontWeight: 'bold', fontSize: '0.75rem' }}>
                {label}
              </TableCell>
            ))}
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index} sx={{ '&:nth-of-type(odd)': { backgroundColor: '#f9f9f9', height: '40px' } }}>
              {columns.map(({ key, type, options }) => (
                <TableCell key={key} sx={{ padding: '6px' }}>
                  {type === 'select' ? (
                    <Select
                      value={row[key]}
                      onChange={e => handleChange(index, key, e.target.value)}
                      variant='standard'
                      sx={{ fontSize: '0.85rem', minWidth: 120 }}
                    >
                      {options.map(option => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  ) : (
                    <TextField
                      value={row[key]}
                      onChange={e => handleChange(index, key, e.target.value)}
                      variant='standard'
                      sx={{ fontSize: '0.85rem', width: '100%' }}
                    />
                  )}
                </TableCell>
              ))}
              <TableCell>
                <Button color='error' onClick={() => handleDeleteRow(index)} sx={{ fontSize: '0.75rem' }}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button onClick={handleAddRow} size='small' variant='outlined' color='primary' sx={{ m: 2, fontSize: '0.75rem' }}>
        Add Row
      </Button>
    </TableContainer>
  )
}
