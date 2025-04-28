import React, { useEffect, useMemo, useState } from 'react'
import { Button, Typography } from '@mui/material'
import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { Modules } from '@/utils/enums/enums'
import ReportBtn from '@/components/shared/reportbtn'
import { formatNumber } from '@/utils/contants/constants'

const TableColumn = ({
  onTransactionClick = () => {},
  onCustomerClick = () => {},
  onBeneficiaryClick = () => {},
  onBusinessClick = () => {},
  isDashboardView
}) => {
  const [complianceStatusState, setComplianceStatusState] = useState([])
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllComplianceStatusAction()).then(res => {
      if (res?.payload?.status === 200) {
        const data = res?.payload?.data
        setComplianceStatusState(data)
      }
    })
  }, [])

  const columns = useMemo(
    () =>
      !isDashboardView
        ? [
            {
              header: 'Transaction#',
              accessorKey: 'reference',
              cell: ({ row }) => {
                const value = row.original.reference
                return (
                  <Typography
                    component='a'
                    onClick={() => onTransactionClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Customer/Business',
              accessorKey: '',
              cell: ({ row }) => {
                const customer = row.original.customer
                const business = row.original.business
                if (customer) {
                  return (
                    <Typography
                      component='a'
                      onClick={() => onCustomerClick(row.original)}
                      style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                    >
                      {customer || 'N/A'}
                    </Typography>
                  )
                } else if (business) {
                  return (
                    <Typography
                      component='a'
                      onClick={() => onBusinessClick(row.original)}
                      style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                    >
                      {business || 'N/A'}
                    </Typography>
                  )
                } else {
                  return <Typography>{'N/A'}</Typography>
                }
              }
            },
            {
              header: 'Beneficiary',
              accessorKey: 'beneficiary',
              cell: ({ row }) => {
                const value = row.original.beneficiary
                return (
                  <Typography
                    component='a'
                    onClick={() => onBeneficiaryClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Amount',
              accessorKey: 'amount',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{formatNumber(value) || ''}</Typography>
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
              header: 'Commission',
              accessorKey: 'commission',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{formatNumber(value) || ''}</Typography>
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
            },
            {
              header: 'Compliance Reasons',
              accessorKey: 'complianceReasons',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },
            {
              header: 'Compliance Status',
              accessorKey: 'complianceStatus',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id
                return (
                  <ComplianceStatusDropDown module={Modules.TRANSACTION} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'Report',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.reference
                return <ReportBtn fileName={fileName} key={rowId} reportId={rowId} />
              }
            }
          ]
        : [
            {
              header: 'Transaction#',
              accessorKey: 'reference',
              cell: ({ row }) => {
                const value = row.original.reference
                return (
                  <Typography
                    component='a'
                    onClick={() => onTransactionClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Customer/Business',
              accessorKey: '',
              cell: ({ row }) => {
                const customer = row.original.customer
                const business = row.original.business
                if (customer) {
                  return (
                    <Typography
                      component='a'
                      onClick={() => onCustomerClick(row.original)}
                      style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                    >
                      {customer || 'N/A'}
                    </Typography>
                  )
                } else if (business) {
                  return (
                    <Typography
                      component='a'
                      onClick={() => onBusinessClick(row.original)}
                      style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                    >
                      {business || 'N/A'}
                    </Typography>
                  )
                } else {
                  return <Typography>{'N/A'}</Typography>
                }
              }
            },
            {
              header: 'Beneficiary',
              accessorKey: 'beneficiary',
              cell: ({ row }) => {
                const value = row.original.beneficiary
                return (
                  <Typography
                    component='a'
                    onClick={() => onBeneficiaryClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || ''}
                  </Typography>
                )
              }
            },
            {
              header: 'Amount',
              accessorKey: 'amount',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{formatNumber(value) || ''}</Typography>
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
              header: 'Commission',
              accessorKey: 'commission',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{formatNumber(value) || ''}</Typography>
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
              header: 'Payment Method',
              accessorKey: 'paymentMethod',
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
                return <Typography>{value || ''}</Typography>
              }
            },
            {
              header: 'Compliance Reasons',
              accessorKey: 'complianceReasons',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || ''}</Typography>
              }
            },
            {
              header: 'Compliance Status',
              accessorKey: 'complianceStatus',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id
                return (
                  <ComplianceStatusDropDown module={Modules.TRANSACTION} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'Report',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.reference
                return <ReportBtn fileName={fileName} key={rowId} reportId={rowId} />
              }
            }
          ],
    []
  )

  return columns
}

export default TableColumn
