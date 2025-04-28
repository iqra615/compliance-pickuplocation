import React, { useEffect, useMemo, useState } from 'react'
import { Button, Typography } from '@mui/material'
import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { Modules, TransactionTypeEnum } from '@/utils/enums/enums'
import ReportBtn from '@/components/shared/reportbtn'
import { formatNumber } from '@/utils/contants/constants'

const TableColumnV2 = ({
  onTransactionClick = () => {},
  onCustomerClick = () => {},
  onBeneficiaryClick = () => {},
  onBusinessClick = () => {},
  isDashboardView = false,
  transactionType = false,
  isReportableTransaction = false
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

  const getComplianceColumns = () => {
    if (isReportableTransaction) return []
    return [
      { header: 'Compliance Reasons', accessorKey: 'complianceReasons', cell: renderText },
      { header: 'Compliance Status', accessorKey: 'complianceStatus', cell: renderComplianceStatus }
    ]
  }

  const getComissionColumns = () => {
    if (isReportableTransaction) return []
    return [{ header: 'Commission', accessorKey: 'commission', cell: renderCommission }]
  }

  const getColumns = () => {
    if (transactionType === TransactionTypeEnum.SEND_MONEY || transactionType === TransactionTypeEnum.RECEIVE_CASH) {
      return [
        { header: 'Transaction#', accessorKey: 'reference', cell: renderTransactionLink },
        { header: 'Customer/Business', accessorKey: 'customerOrBusiness', cell: renderCustomerOrBusiness },
        { header: 'Beneficiary', accessorKey: 'beneficiary', cell: renderBeneficiaryLink },
        { header: 'Amount', accessorKey: 'amount', cell: renderAmount },
        { header: 'Currency', accessorKey: 'currency', cell: renderCurrency },
        ...getComissionColumns(),
        { header: 'Date', accessorKey: 'date', cell: renderDate },
        { header: 'Type', accessorKey: 'typeText', cell: renderText },
        { header: 'Payment Method', accessorKey: 'paymentMethod', cell: renderText },
        { header: 'Status', accessorKey: 'status', cell: renderText },
        ...getComplianceColumns(),
        { header: 'Report', accessorKey: 'reference', cell: renderReportButton }
      ]
    } else if (
      transactionType === TransactionTypeEnum.CONVERSION ||
      transactionType === TransactionTypeEnum.TOP_UP_PAYMENT ||
      transactionType === TransactionTypeEnum.WITHDRAW_PAYMENT
    ) {
      return [
        { header: 'Transaction#', accessorKey: 'reference', cell: renderTransactionLink },
        { header: 'Amount', accessorKey: 'amount', cell: renderAmount },
        { header: 'Currency', accessorKey: 'currency', cell: renderCurrency },
        ...getComissionColumns(),
        { header: 'Date', accessorKey: 'date', cell: renderDate },
        { header: 'Type', accessorKey: 'typeText', cell: renderText },
        { header: 'Status', accessorKey: 'status', cell: renderText },
        { header: 'Payment Method', accessorKey: 'paymentMethod', cell: renderText },
        ...getComplianceColumns(),
        { header: 'Report', accessorKey: 'reference', cell: renderReportButton }
      ]
    } else if (isReportableTransaction) {
      return [
        { header: 'Transaction#', accessorKey: 'reference', cell: renderTransactionLink },
        { header: 'Customer/Business', accessorKey: 'customerOrBusiness', cell: renderCustomerOrBusiness },
        { header: 'Beneficiary', accessorKey: 'beneficiary', cell: renderBeneficiaryLink },
        { header: 'Amount', accessorKey: 'amount', cell: renderAmount },
        { header: 'Currency', accessorKey: 'currency', cell: renderCurrency },
        // { header: 'Commission', accessorKey: 'commission', cell: renderCommission },
        { header: 'Date', accessorKey: 'date', cell: renderDate },
        { header: 'Type', accessorKey: 'typeText', cell: renderText },
        { header: 'Status', accessorKey: 'status', cell: renderText },
        { header: 'Payment Method', accessorKey: 'paymentMethod', cell: renderText },

        // { header: 'Compliance Reasons', accessorKey: 'complianceReasons', cell: renderText },
        { header: 'Report', accessorKey: 'reference', cell: renderReportButton }
      ]
    } else if (isDashboardView) {
      return [
        { header: 'Transaction#', accessorKey: 'reference', cell: renderTransactionLink },
        { header: 'Customer/Business', accessorKey: 'customerOrBusiness', cell: renderCustomerOrBusiness },
        { header: 'Beneficiary', accessorKey: 'beneficiary', cell: renderBeneficiaryLink },
        { header: 'Amount', accessorKey: 'amount', cell: renderAmount },
        { header: 'Currency', accessorKey: 'currency', cell: renderCurrency },
        { header: 'Commission', accessorKey: 'commission', cell: renderCommission },
        { header: 'Date', accessorKey: 'date', cell: renderDate },
        { header: 'Type', accessorKey: 'typeText', cell: renderText },
        { header: 'Payment Method', accessorKey: 'paymentMethod', cell: renderText },

        { header: 'Status', accessorKey: 'status', cell: renderText },
        { header: 'Compliance Reasons', accessorKey: 'complianceReasons', cell: renderText },
        { header: 'Compliance Status', accessorKey: 'complianceStatus', cell: renderComplianceStatus },
        { header: 'Report', accessorKey: 'reference', cell: renderReportButton }
      ]
    }
    return [
      { header: 'Transaction#', accessorKey: 'reference', cell: renderTransactionLink },
      { header: 'Customer/Business', accessorKey: 'customerOrBusiness', cell: renderCustomerOrBusiness },
      { header: 'Beneficiary', accessorKey: 'beneficiary', cell: renderBeneficiaryLink },
      { header: 'Amount', accessorKey: 'amount', cell: renderAmount },
      { header: 'Currency', accessorKey: 'currency', cell: renderCurrency },
      { header: 'Commission', accessorKey: 'commission', cell: renderCommission },
      { header: 'Date', accessorKey: 'date', cell: renderDate },
      { header: 'Type', accessorKey: 'typeText', cell: renderText },
      { header: 'Status', accessorKey: 'status', cell: renderText },
      { header: 'Payment Method', accessorKey: 'paymentMethod', cell: renderText },

      { header: 'Compliance Reasons', accessorKey: 'complianceReasons', cell: renderText },
      { header: 'Compliance Status', accessorKey: 'complianceStatus', cell: renderComplianceStatus },
      { header: 'Report', accessorKey: 'reference', cell: renderReportButton }
    ]
  }

  // Render functions for individual cells
  const renderTransactionLink = ({ row }) => {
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
    return <ReportBtn fileName={fileName} key={rowId} reportId={rowId} />
  }

  const columns = useMemo(() => getColumns(), [transactionType, isReportableTransaction, isDashboardView])

  return columns
}

export default TableColumnV2
