import React, { useEffect, useMemo, useState } from 'react'
import { Typography, Chip, Button, CircularProgress } from '@mui/material'

import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { Modules } from '@/utils/enums/enums'
import AMLReportBtn from '../ui/aml-report-btn'
import RequesterTransactionHistoryBtn from '@/views/transactions/requester-history/history-btn'

const TableColumn = ({ onCustomerClick, isDashboardView }) => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllComplianceStatusAction()).then(res => {
      if (res?.payload?.status === 200) {
        const data = res?.payload?.data
      }
    })
  }, [])

  const columns = useMemo(
    () =>
      !isDashboardView
        ? [
            {
              header: 'Account#',
              accessorKey: 'accountNumber',
              cell: ({ row }) => {
                const value = row.original.accountNumber
                return (
                  <Typography
                    component='a'
                    onClick={() => onCustomerClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || 'N/A'}
                  </Typography>
                )
              }
            },

            {
              header: 'Type',
              accessorKey: 'express',
              cell: ({ getValue }) => {
                const value = getValue()
                return (
                  <Chip
                    variant='tonal'
                    label={`${value ? 'Express' : 'Full'}`}
                    size='small'
                    color={value ? 'success' : 'error'}
                  />
                )
              }
            },
            {
              header: 'First Name',
              accessorKey: 'firstName',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },

            {
              header: 'Middle Name',
              accessorKey: 'middleName',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Last Name',
              accessorKey: 'lastName',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Date of Birth',
              accessorKey: 'dateOfBirth',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Date',
              accessorKey: 'date',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },

            {
              header: 'Phone Number',
              accessorKey: 'contactNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Nationality',
              accessorKey: 'nationality',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Occupation',
              accessorKey: 'occupation',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },

            {
              header: 'Country',
              accessorKey: 'country',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },

            {
              header: 'Status',
              accessorKey: 'status',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id

                return (
                  <ComplianceStatusDropDown module={Modules.CUSTOMER} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'AML Report',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.firstName + '_' + row.original?.accountNumber
                return <AMLReportBtn fileName={fileName} key={rowId} requesterId={rowId} />
              }
            },
            {
              header: 'Transaction',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.accountNumber + ' ' + row.original?.firstName + ' -'
                return <RequesterTransactionHistoryBtn key={rowId} requesterId={rowId} title={fileName} />
              }
            },
            {
              header: 'Transaction',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.accountNumber + ' ' + row.original?.firstName + ' -'
                return <RequesterTransactionHistoryBtn key={rowId} requesterId={rowId} title={fileName} />
              }
            }
          ]
        : [
            {
              header: 'Account#',
              accessorKey: 'accountNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Customer',
              accessorKey: 'firstName',
              cell: ({ row }) => {
                const value = row.original.firstName
                return (
                  <Typography
                    component='a'
                    onClick={() => onCustomerClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Type',
              accessorKey: 'express',
              cell: ({ getValue }) => {
                const value = getValue()
                return (
                  <Chip
                    variant='tonal'
                    label={`${value ? 'Express' : 'Full'}`}
                    size='small'
                    color={value ? 'success' : 'error'}
                  />
                )
              }
            },
            {
              header: 'Status',
              accessorKey: 'status',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id

                return (
                  <ComplianceStatusDropDown module={Modules.CUSTOMER} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'AML Report',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.firstName + '_' + row.original?.accountNumber
                return <AMLReportBtn fileName={fileName} key={rowId} requesterId={rowId} />
              }
            },
            {
              header: 'Transaction',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.accountNumber + ' ' + row.original?.firstName + ' -'
                return <RequesterTransactionHistoryBtn key={rowId} requesterId={rowId} title={fileName} />
              }
            }
          ],
    []
  )

  return columns
}

export default TableColumn
