import React, { useMemo, useState } from 'react'
import { Typography } from '@mui/material'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'

const AmlReportTableColumn = ({ fileName = '' }) => {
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
        header: 'Match',
        accessorKey: 'vouchStatus',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || 'N/A'}</Typography>
        }
      },
      {
        header: 'Hits',
        accessorKey: 'totalHits',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || '0'}</Typography>
        }
      },
      {
        header: 'Date',
        accessorKey: 'requestedAt',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || '0'}</Typography>
        }
      },
      {
        header: 'AML Report',
        accessorKey: '',
        cell: ({ row }) => {
          const rowId = row.original.id
          // const fileName = row.original?.firstName + '_' + row.original?.accountNumber
          return <AMLReportBtn byAmlId={true} fileName={fileName} key={rowId} requesterId={rowId} />
        }
      }
    ],
    []
  )

  return columns
}

export default AmlReportTableColumn
