import React, { useEffect, useMemo, useState } from 'react'
import { Typography } from '@mui/material'
import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { BeneficiaryType, BeneficiaryTypeEnum, Modules } from '@/utils/enums/enums'
import AMLReportBtn from '@/views/customer/ui/aml-report-btn'
import {
  BeneficiaryRegionalTypeEnum,
  BeneficiaryTransactionTypeEnum,
  getLabelByBeneficiaryTransactionType
} from '@/utils/helpers/beneficiary'

const TableColumn = ({ onBusinessClick, onBeneficiaryClick, onCustomerClick, isDashboardView }) => {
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
              header: 'Name',
              accessorKey: 'name',
              cell: ({ row }) => {
                const value = row.original.name
                return (
                  <Typography
                    component='a'
                    onClick={() => onBeneficiaryClick(row.original)}
                    style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
                  >
                    {value || 'N/A'}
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
              header: 'Type',
              accessorKey: 'type',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{getLabelByBeneficiaryTransactionType(value) || ''}</Typography>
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
              header: 'Country',
              accessorKey: 'country',
              cell: ({ getValue }) => {
                const value = getValue()
                return <Typography>{value || 'N/A'}</Typography>
              }
            },
            {
              header: 'Currency',
              accessorKey: 'currency',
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
            },
            {
              header: 'Compliance Status',
              accessorKey: 'complianceStatus',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id
                return (
                  <ComplianceStatusDropDown module={Modules.BENEFICIARY} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'AML Report',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.name
                const isShowAml =
                  row.original?.beneficiaryType?.toLowerCase() == BeneficiaryRegionalTypeEnum.PERSONAL.toLowerCase() ||
                  row?.original?.type == BeneficiaryTransactionTypeEnum.CASH_PAYOUT ||
                  row?.original?.type == BeneficiaryTransactionTypeEnum.MOBILE_PAYOUT
                return isShowAml ? <AMLReportBtn fileName={fileName} key={rowId} requesterId={rowId} /> : <></>
              }
            }
          ]
        : [
            {
              header: 'Name',
              accessorKey: 'name',
              cell: ({ row }) => {
                const value = row.original.name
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
              header: 'Compliance Status',
              accessorKey: 'complianceStatus',
              cell: ({ row, getValue }) => {
                const value = getValue()

                const rowId = row.original.id
                return (
                  <ComplianceStatusDropDown module={Modules.BENEFICIARY} key={rowId} id={rowId} defaultvalue={value} />
                )
              }
            },
            {
              header: 'AML Report',
              accessorKey: '',
              cell: ({ row }) => {
                const rowId = row.original.id
                const fileName = row.original?.name
                const isShowAml =
                  row.original?.beneficiaryType?.toLowerCase() == BeneficiaryRegionalTypeEnum.PERSONAL.toLowerCase() ||
                  row?.original?.type == BeneficiaryTransactionTypeEnum.CASH_PAYOUT ||
                  row?.original?.type == BeneficiaryTransactionTypeEnum.MOBILE_PAYOUT
                return isShowAml ? <AMLReportBtn fileName={fileName} key={rowId} requesterId={rowId} /> : <></>
              }
            }
          ],
    []
  )

  return columns
}

export default TableColumn
