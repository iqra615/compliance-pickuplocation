'use client'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import CustomerTable from '../table'
import { getAllBusinessAction } from '@/redux/business/action'
import BusinessFilter from './filter'
import BusinessTable from '../table'

const AllBusinessPage = ({ isDashboardView = false }) => {
  const [businessData, setBusinessData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isAllLoading, setisAllLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [filterSelection, setFilterSelection] = useState({
    text: '',
    complianceStatus: isDashboardView ? 'Pending' : ''
  })
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: isDashboardView ? 5 : 10
  })

  const [isSearchLoading, setIsSearchLoading] = useState(false)

  const dispatch = useDispatch()

  const handleRefershBtn = () => {
    setBusinessData([])
    setTotalRecords(0)
    setFilterSelection({
      text: '',
      complianceStatus: ''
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
      text,
      complianceStatus: filterSelection.complianceStatus
    }

    if (!payload.complianceStatus) {
      delete payload.complianceStatus
    }

    let response = await dispatch(getAllBusinessAction({ requestObj: payload }))

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setBusinessData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  const handleSearch = async text => {
    setIsSearchLoading(true)
    setSearchText(text)
    setBusinessData([])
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
              Pending Business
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
            <BusinessFilter
              onRefreshCilcked={handleRefershBtn}
              isSearchLoading={isSearchLoading}
              onSeachClick={handleSearch}
              filterSelection={filterSelection}
              setFilterSelection={setFilterSelection}
            />
          )}
          {isAllLoading ? (
            <Grid item xs={12} sm={12} display='flex' justifyContent='center' alignItems='center'>
              <CircularProgress size={24} sx={{ mt: 3 }} />
            </Grid>
          ) : (
            <Grid item xs={12} sm={12}>
              <BusinessTable
                isDashboardView={isDashboardView}
                data={businessData}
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
export default AllBusinessPage
