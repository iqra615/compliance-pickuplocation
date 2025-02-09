import React, { useEffect, useMemo, useState } from 'react'
import { Typography } from '@mui/material'

const TableColumn = ({ onSuspiciousReportClick }) => {
  const columns = useMemo(
    () => [
      {
        header: 'Issue Type',
        accessorKey: 'issueType',
        cell: ({ row }) => {
          const value = row.original.issueType
          return (
            <Typography
              component='a'
              onClick={() => onSuspiciousReportClick(row.original)}
              style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
            >
              {value || 'N/A'}
            </Typography>
          )
        }
      },
      {
        header: 'Incident Description',
        accessorKey: 'incidentDescription',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || 'N/A'}</Typography>
        }
      },
      {
        header: 'Incident Date',
        accessorKey: 'incidentDate',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || 'N/A'}</Typography>
        }
      },

      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || 'N/A'}</Typography>
        }
      }
    ],
    []
  )

  return columns
}

export default TableColumn
