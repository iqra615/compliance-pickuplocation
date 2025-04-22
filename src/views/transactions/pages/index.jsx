'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'

import SearchFilter from './search-filter'
import TransactionFilters from './other-filters'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { format } from 'date-fns'
import AllTransacationTable from '../table/table'
import { AllTransactionTypes, TransactionTypeEnum } from '@/utils/enums/enums'
import {
  findAllReportableAction,
  getAllReportableConversionTransactionAction,
  getAllReportableReceiveMoneyTransactionAction,
  getAllReportableSendMoneyTransactionAction,
  getAllReportableTransactionAction,
  getAllTransactionAction,
  getAllTransactionByRequesterAction
} from '@/redux/transaction/action'
import TransactionOtherFilters from './search-filter'
import { exportToExcel } from '@/utils/generate-report'

const AllTransactionStatusPage = ({
  isReportableTransaction = false,
  requesterId = null,
  isDashboardView = false,
  transactionType = null
}) => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')

  const [appliedFilters, setAppliedFilters] = useState({})

  const [isGenratingReport, setIsGenratingReport] = useState({
    isPdf: false,
    isCsv: false
  })

  const [filterSelection, setFilterSelection] = useState({
    fromDate: null,
    toDate: null,
    text: '',
    transactionType: transactionType ? transactionType : '',
    transactionStatus: '',
    complianceStatus: isDashboardView ? 'OnHold' : ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [transactionData, setTransactionData] = useState([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: isDashboardView ? 5 : 10
  })

  const [isSearchLoading, setIsSearchLoading] = useState(false)

  const fetchData = async (text = '', filterSelection = {}, pagination) => {
    setIsLoading(true)
    const { pageNumber, pageSize } = pagination

    const payload = {
      page: pageNumber,
      pageSize,
      text,
      fromDate: filterSelection?.fromDate ? format(filterSelection.fromDate, 'yyyy-MM-dd') : null,
      toDate: filterSelection?.toDate ? format(filterSelection.toDate, 'yyyy-MM-dd') : null,
      transactionType: filterSelection.transactionType,
      transactionStatus: filterSelection.transactionStatus,
      complianceStatus: filterSelection.complianceStatus
    }

    if (payload.fromDate == null) {
      delete payload.fromDate
    }

    if (!payload.transactionType) {
      delete payload.transactionType
    }

    if (!payload.transactionStatus) {
      delete payload.transactionStatus
    }
    if (!payload.complianceStatus) {
      delete payload.complianceStatus
    }

    if (payload.toDate == null) {
      delete payload.toDate
    }
    if (!payload.text) {
      delete payload.text
    }

    let response = null
    if (isReportableTransaction) {
      const reportablePayload = payload
      delete reportablePayload.transactionType
      if (transactionType == TransactionTypeEnum.CONVERSION) {
        response = await dispatch(getAllReportableConversionTransactionAction({ requestObj: reportablePayload }))
      } else if (transactionType == TransactionTypeEnum.SEND_MONEY) {
        response = await dispatch(getAllReportableSendMoneyTransactionAction({ requestObj: reportablePayload }))
      } else if (transactionType == TransactionTypeEnum.RECEIVE_CASH) {
        response = await dispatch(getAllReportableReceiveMoneyTransactionAction({ requestObj: reportablePayload }))
      } else {
        response = await dispatch(getAllReportableTransactionAction({ requestObj: reportablePayload }))
      }
    } else {
      response = requesterId
        ? await dispatch(getAllTransactionByRequesterAction({ requestObj: { ...payload, requesterId } }))
        : await dispatch(getAllTransactionAction({ requestObj: payload }))
    }

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setTransactionData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  const fetchDataForReport = async (text = '', printType) => {
    const {
      fromDate = null,
      toDate = null,
      transactionType,
      transactionStatus = '',
      complianceStatus = ''
    } = appliedFilters

    const payload = {
      page: 1,
      pageSize: totalRecords,
      text,
      fromDate: fromDate ? format(filterSelection.fromDate, 'yyyy-MM-dd') : null,
      toDate: toDate ? format(filterSelection.toDate, 'yyyy-MM-dd') : null,
      transactionStatus,
      complianceStatus,
      transactionType
    }

    if (!payload.transactionStatus) {
      delete payload.transactionStatus
    }
    if (!payload.complianceStatus) {
      delete payload.complianceStatus
    }
    if (!payload.transactionType) {
      delete payload.transactionType
    }

    if (payload.toDate == null) {
      delete payload.toDate
    }
    if (payload.fromDate == null) {
      delete payload.fromDate
    }

    if (!payload.text) {
      delete payload.text
    }

    let response = null
    if (isReportableTransaction) {
      const reportablePayload = payload
      delete reportablePayload.transactionType
      if (transactionType == TransactionTypeEnum.CONVERSION) {
        response = await dispatch(getAllReportableConversionTransactionAction({ requestObj: reportablePayload }))
      } else if (transactionType == TransactionTypeEnum.SEND_MONEY) {
        response = await dispatch(getAllReportableSendMoneyTransactionAction({ requestObj: reportablePayload }))
      } else if (transactionType == TransactionTypeEnum.RECEIVE_CASH) {
        response = await dispatch(getAllReportableReceiveMoneyTransactionAction({ requestObj: reportablePayload }))
      } else {
        response = await dispatch(getAllReportableTransactionAction({ requestObj: reportablePayload }))
      }
    } else {
      response = requesterId
        ? await dispatch(getAllTransactionByRequesterAction({ requestObj: { ...payload, requesterId } }))
        : await dispatch(getAllTransactionAction({ requestObj: payload }))
    }

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response.payload.data
      if (printType == 'pdf') {
      } else {
        const tableData = records.map(record => ({
          Transaction: record.reference,
          'Customer/Business': record.customer || record.business,
          Beneficiary: record.beneficiary,
          Amount: record.amount,
          Currency: record.currency,
          Date: record.date,
          Type: record.typeText,
          Satus: record.status
        }))
        exportToExcel(tableData, 'Reportable_Transactions')
      }
    }
    setIsGenratingReport({
      isCsv: false,
      isPdf: false
    })
  }

  const handleRefresh = () => {
    setTransactionData([])
    setTotalRecords(0)
    setAppliedFilters({})
    setFilterSelection({
      toDate: null,
      fromDate: null,
      text: '',
      complianceStatus: '',
      transactionType: transactionType,
      transactionStatus: ''
    })
    setSearchText('')
    setPagination({
      pageNumber: 1,
      pageSize: 10
    })
  }

  const handleSearch = async text => {
    setIsSearchLoading(true)
    setSearchText(text)
    setTransactionData([])
    setAppliedFilters(filterSelection)
    setPagination({
      pageNumber: 1,
      pageSize: 10
    })
  }

  useEffect(() => {
    fetchData(searchText, filterSelection, pagination)
  }, [searchText, pagination])

  const onPagination = paging => {
    setPagination(paging)
  }

  const onCSVBtnClicked = () => {
    setIsGenratingReport({
      isCsv: true,
      isPdf: false
    })
    fetchDataForReport(searchText, filterSelection, 'csv')
  }

  return (
    <Card className='bs-full '>
      {isDashboardView && (
        <CardHeader
          title={
            <Typography variant='h6' sx={{ color: 'black' }}>
              Pending Transactions
            </Typography>
          }
          sx={{
            backgroundColor: '#F3F4F6',
            padding: '16px'
          }}
        />
      )}
      <Divider />
      <CardContent sx={{ padding: '0px' }}>
        <Grid container>
          {!isDashboardView && (
            <TransactionFilters
              transactionType={transactionType}
              onRefreshClicked={handleRefresh}
              isSearchLoading={isSearchLoading}
              onSeachClick={handleSearch}
              filterSelection={filterSelection}
              setFilterSelection={setFilterSelection}
              isReportableTransaction={isReportableTransaction}
            />
          )}
          {!isDashboardView && isReportableTransaction && (
            <TransactionOtherFilters onCSVBtnClicked={onCSVBtnClicked} isGenratingReport={isGenratingReport} />
          )}

          <Grid item xs={12} sm={12}>
            <AllTransacationTable
              isDashboardView={isDashboardView}
              totalRecords={totalRecords}
              pagination={pagination}
              onPagination={onPagination}
              data={transactionData}
              isReportableTransaction={isReportableTransaction}
              transactionType={transactionType}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
export default AllTransactionStatusPage
