import React, { useMemo, useState } from 'react'
import { Typography } from '@mui/material'

const AmlReportTableColumn = ({ onFinalDelete, onFinalUpdate }) => {
  const columns = useMemo(
    () => [
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || 'N/A'}</Typography>
        }
      },
      {
        header: 'Vouch Status',
        accessorKey: 'vouchStatus',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || 'N/A'}</Typography>
        }
      },
      {
        header: 'Total Hits',
        accessorKey: 'totalHits',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || '0'}</Typography>
        }
      },
      {
        header: 'Requested At',
        accessorKey: 'requestedAt',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || '0'}</Typography>
        }
      }
    ],
    []
  )

  return columns
}

export default AmlReportTableColumn
