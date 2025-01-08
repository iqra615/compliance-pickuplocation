'use client'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import CustomerFilter from './filter'

import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getAllCustomerAction } from '@/redux/customer/action'
import CustomerTable from '../table'

const AllCustomer = () => {
  const [customerData, setCustomerData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isAllLoading, setisAllLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [filterSelection, setFilterSelection] = useState({
    text: ''
  })
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10
  })

  const [isSearchLoading, setIsSearchLoading] = useState(false)

  const dispatch = useDispatch()

  const handleRefershBtn = () => {
    setCustomerData([])
    setTotalRecords(0)
    setFilterSelection({
      text: ''
    })
    setSearchText('')
    setPagination({
      pageNumber: 1,
      pageSize: 10
    })
  }

  const fetchData = async (text = '', filterSelection = {}, pagination) => {
    setIsLoading(true)
    const { pageNumber, pageSize } = pagination

    const payload = {
      page: pageNumber,
      pageSize,
      text
    }

    let response = await dispatch(getAllCustomerAction({ requestObj: payload }))

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setCustomerData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  const handleSearch = async text => {
    setIsSearchLoading(true)
    setSearchText(text)
    setCustomerData([])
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
      <Divider />
      <CardContent sx={{ padding: '0px' }}>
        <Grid container>
          <CustomerFilter
            onRefreshCilcked={handleRefershBtn}
            isSearchLoading={isSearchLoading}
            onSeachClick={handleSearch}
          />
          {isAllLoading ? (
            <Grid item xs={12} sm={12} display='flex' justifyContent='center' alignItems='center'>
              <CircularProgress size={24} sx={{ mt: 3 }} />
            </Grid>
          ) : (
            <Grid item xs={12} sm={12}>
              <CustomerTable
                data={customerData}
                totalRecords={totalRecords}
                pagination={pagination}
                onPagination={onPagination}
              />
            </Grid>
          )}
          <Grid item xs={12} sm={12}></Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
export default AllCustomer
