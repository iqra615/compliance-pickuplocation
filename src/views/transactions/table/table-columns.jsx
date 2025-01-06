import React, { useMemo } from 'react'
import { Typography, Button } from '@mui/material'

const TableColumn = ({}) => {
  const columns = useMemo(
    () => [
      {
        header: 'Transaction#',
        accessorKey: 'reference',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Amount',
        accessorKey: 'amount',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Currency',
        accessorKey: 'currency',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Date',
        accessorKey: 'date',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Type',
        accessorKey: 'typeText',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      }
    ],
    []
  )

  return columns
}

export default TableColumn
