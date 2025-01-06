'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'

import SearchFilter from './search-filter'
import TransactionFilters from './other-filters'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { format } from 'date-fns'
import AllTransacationTable from '../table/table'
import { AllTransactionTypes } from '@/utils/enums/enums'
import { getAllTransactionAction } from '@/redux/transaction/action'

const AllTransactionStatusPage = ({}) => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')
  const [filterSelection, setFilterSelection] = useState({
    fromDate: null,
    toDate: null,
    text: '',
    transactionType: '',
    transactionStatus: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [transactionData, setTransactionData] = useState([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10
  })

  const [isSearchLoading, setIsSearchLoading] = useState(false)

  const fetchData = async (text = '', filterSelection = {}) => {
    setIsLoading(true)
    const { pageNumber, pageSize } = pagination

    const payload = {
      page: pageNumber,
      pageSize,
      text,
      fromDate: filterSelection?.fromDate ? format(filterSelection.fromDate, 'yyyy-MM-dd') : null,
      toDate: filterSelection?.toDate ? format(filterSelection.toDate, 'yyyy-MM-dd') : null,
      transactionType: filterSelection.transactionType,
      transactionStatus: filterSelection.transactionStatus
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

    if (payload.toDate == null) {
      delete payload.toDate
    }
    if (!payload.text) {
      delete payload.text
    }

    let response = await dispatch(getAllTransactionAction({ requestObj: payload }))

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response.payload.data
      setTransactionData(prev => [...records])
      setPagination(prev => ({
        ...prev,
        totalRecords: totalRecords
      }))
    }
    setIsLoading(false)
  }

  const handleRefresh = () => {
    setTransactionData([])

    setFilterSelection({
      toDate: null,
      fromDate: null,
      text: '',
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
    setTransactionData([]) // Clear existing data on new search

    setPagination({
      pageNumber: 1,
      pageSize: 10
    })
    await fetchData(text, filterSelection)

    setIsSearchLoading(false)
  }

  //   useEffect(() => {
  //     setTransactionData([])
  //     fetchData()
  //   }, [])
  // useEffect(() => {
  //   setTransactionData([])
  //   fetchData(searchText, filterSelection)
  // }, [filterSelection.fromDate, filterSelection.toDate])

  useEffect(() => {
    setTransactionData([])
    fetchData('', filterSelection)
  }, [])

  const onPagination = paging => {
    setPagination(paging)
  }

  return (
    <Card className='bs-full '>
      <CardHeader
        title={
          <Typography variant='h6' sx={{ color: 'black' }}>
            Transactions
          </Typography>
        }
        sx={{
          backgroundColor: '#F3F4F6', // Same background color as in your DashboardStatistics
          padding: '16px'
        }}
      />
      <Divider />
      <CardContent sx={{ padding: '0px' }}>
        <Grid container>
          <TransactionFilters
            onRefreshClicked={handleRefresh}
            isSearchLoading={isSearchLoading}
            onSeachClick={handleSearch}
            filterSelection={filterSelection}
            setFilterSelection={setFilterSelection}
          />
          {/* <SearchFilter
            onRefreshClicked={handleRefresh}
            isSearchLoading={isSearchLoading}
            onSeachClick={handleSearch}
          /> */}

          <Grid item xs={12} sm={12}>
            <AllTransacationTable
              totalRecords={totalRecords}
              pagination={pagination}
              onPagination={onPagination}
              data={transactionData}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
export default AllTransactionStatusPage
