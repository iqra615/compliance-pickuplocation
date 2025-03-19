import React, { useEffect, useMemo, useState } from 'react'
import { Typography, Chip, Button, CircularProgress } from '@mui/material'

import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { Modules } from '@/utils/enums/enums'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import RequesterTransactionHistoryBtn from '@/views/transactions/requester-history/history-btn'

const TableColumn = ({ onBusinessClick, onCustomerClick, isDashboardView }) => {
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
                    onClick={() => onBusinessClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Title',
              accessorKey: 'title',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Registration Number#',
              accessorKey: 'registrationNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Business Sector',
              accessorKey: 'businessSector',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Customer',
              accessorKey: 'customerName',
              cell: ({ row }) => {
                const value = row.original.customerName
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
              header: 'Date',
              accessorKey: 'date',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Tax ID Number',
              accessorKey: 'taxIdNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },

            {
              header: 'Phone Number',
              accessorKey: 'phoneNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },
            {
              header: 'city',
              accessorKey: 'city',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },

            {
              header: 'Country',
              accessorKey: 'country',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },

            {
              header: 'Status',
              accessorKey: 'status',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id

                return (
                  <ComplianceStatusDropDown module={Modules.BUSINESS} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'Transaction',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.accountNumber + ' ' + row.original?.title + ' -'
                return <RequesterTransactionHistoryBtn key={rowId} requesterId={rowId} title={fileName} />
              }
            }
          ]
        : [
            {
              header: 'Account#',
              accessorKey: 'accountNumber',
              cell: ({ row }) => {
                const value = row.original.accountNumber
                return (
                  <Typography
                    component='a'
                    onClick={() => onBusinessClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Title',
              accessorKey: 'title',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Registration Number#',
              accessorKey: 'registrationNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Business Sector',
              accessorKey: 'businessSector',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Customer',
              accessorKey: 'customerName',
              cell: ({ row }) => {
                const value = row.original.customerName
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
              header: 'Date',
              accessorKey: 'date',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },

            {
              header: 'Tax ID Number',
              accessorKey: 'taxIdNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },

            {
              header: 'Phone Number',
              accessorKey: 'phoneNumber',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },
            {
              header: 'city',
              accessorKey: 'city',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },

            {
              header: 'Country',
              accessorKey: 'country',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },

            {
              header: 'Status',
              accessorKey: 'status',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id

                return (
                  <ComplianceStatusDropDown module={Modules.BUSINESS} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'Transaction',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.accountNumber + ' ' + row.original?.title + ' -'
                return <RequesterTransactionHistoryBtn key={rowId} requesterId={rowId} title={fileName} />
              }
            }
          ],
    []
  )

  return columns
}

export default TableColumn
