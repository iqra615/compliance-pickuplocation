'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'

import SearchFilter from './search-filter'
import TransactionFilters from './other-filters'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { format } from 'date-fns'
import AllTransacationTable from '../table/table'
import { AllTransactionTypes } from '@/utils/enums/enums'
import {
  findAllReportableAction,
  getAllTransactionAction,
  getAllTransactionByRequesterAction
} from '@/redux/transaction/action'

const AllTransactionStatusPage = ({
  isReportableTransaction = false,
  requesterId = null,
  isDashboardView = false,
  transactionType = null
}) => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')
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

    let response = isReportableTransaction
      ? await dispatch(findAllReportableAction({ requestObj: payload }))
      : requesterId
        ? await dispatch(getAllTransactionByRequesterAction({ requestObj: { ...payload, requesterId } }))
        : await dispatch(getAllTransactionAction({ requestObj: payload }))

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setTransactionData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  const handleRefresh = () => {
    setTransactionData([])
    setTotalRecords(0)
    setFilterSelection({
      toDate: null,
      fromDate: null,
      text: '',
      complianceStatus: '',
      transactionType: '',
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
