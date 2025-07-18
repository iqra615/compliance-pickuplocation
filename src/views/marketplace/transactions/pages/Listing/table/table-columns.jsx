import React, { useEffect, useMemo, useState } from 'react'
import { Button, Typography } from '@mui/material'
import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'

import { Modules, TransactionTypeEnum } from '@/utils/enums/enums'
import ReportBtn from '@/components/shared/MarketplaceReportBtn'
import { formatNumber } from '@/utils/contants/constants'

const TableColumnV2 = ({ handleDetailsClick }) => {
  const getComplianceColumns = () => {
    return [
      { header: 'Compliance Reasons', accessorKey: 'complianceReasons', cell: renderText },
      { header: 'Compliance Status', accessorKey: 'complianceStatus', cell: renderComplianceStatus }
    ]
  }

  const getComissionColumns = () => {
    return [{ header: 'Commission', accessorKey: 'commission', cell: renderCommission }]
  }

  const getColumns = () => {
    return [
      {
        header: 'Transaction#',
        accessorKey: 'reference',
        cell: ({ row }) => {
          const value = row.original.reference
          return (
            <Typography
              component='a'
              onClick={() => handleDetailsClick(row.original)}
              style={{ cursor: 'pointer', textDecoration: 'underline', color: '#1976d2' }}
            >
              {value || ''}
            </Typography>
          )
        }
      },
      { header: 'Amount', accessorKey: 'amount', cell: renderAmount },
      { header: 'Currency', accessorKey: 'currency', cell: renderCurrency },
      // ...getComissionColumns(),
      { header: 'Date', accessorKey: 'date', cell: renderDate },
      // { header: 'Type', accessorKey: 'typeText', cell: renderText },
      { header: 'Status', accessorKey: 'status', cell: renderText },
      { header: 'Payment Method', accessorKey: 'paymentMethod', cell: renderText },
      // ...getComplianceColumns(),
      { header: 'Report', accessorKey: 'reference', cell: renderReportButton }
    ]
  }

  // Render functions for individual cells
  const renderTransactionLink = ({ row }) => {
    const value = row.original.reference
    return (
      <Typography
        component='a'
        // onClick={() => onTransactionClick(row.original)}
        style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
      >
        {value || ''}
      </Typography>
    )
  }

  const renderCustomerOrBusiness = ({ row }) => {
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

  const renderBeneficiaryLink = ({ row }) => {
    const value = row.original.beneficiary
    if (value) {
      return (
        <Typography
          component='a'
          onClick={() => onBeneficiaryClick(row.original)}
          style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
        >
          {value || ''}
        </Typography>
      )
    } else {
      return <Typography>{'N/A'}</Typography>
    }
  }

  const renderAmount = ({ getValue }) => {
    const value = getValue()
    return <Typography>{formatNumber(value) || ''}</Typography>
  }

  const renderCurrency = ({ getValue }) => {
    const value = getValue()
    return <Typography>{value || ''}</Typography>
  }

  const renderCommission = ({ getValue }) => {
    const value = getValue()
    return <Typography>{formatNumber(value) || ''}</Typography>
  }

  const renderDate = ({ getValue }) => {
    const value = getValue()
    return <Typography>{value || ''}</Typography>
  }

  const renderText = ({ getValue }) => {
    const value = getValue()
    return <Typography>{value || ''}</Typography>
  }

  const renderComplianceStatus = ({ row, getValue }) => {
    const value = getValue()
    const rowId = row.original.id
    return <ComplianceStatusDropDown module={Modules.TRANSACTION} key={rowId} id={rowId} defaultvalue={value} />
  }

  const renderReportButton = ({ row }) => {
    const rowId = row.original.id
    const fileName = row.original?.reference
    return <ReportBtn fileName={fileName} key={rowId} reportId={fileName} />
  }

  const columns = useMemo(() => getColumns(), [getColumns])

  return columns
}

export default TableColumnV2
