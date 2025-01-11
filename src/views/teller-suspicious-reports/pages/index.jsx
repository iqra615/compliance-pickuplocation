'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { format } from 'date-fns'
import { getAllTellerSuspiciousReportsAction } from '@/redux/teller/action'
import TellersuspiciousReportsFilters from './other-filters'
import TellerSuspiciousReportsTable from '../table/table'

const AllTellerSuspiciousReportsPage = ({}) => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')
  const [filterSelection, setFilterSelection] = useState({
    fromDate: null,
    toDate: null,
    text: '',
    issueType: '',
    status: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [tellerSuspiciousReportsData, setTellerSuspiciousReportsData] = useState([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10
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
      issueType: filterSelection.issueType,
      status: filterSelection.status
    }

    if (payload.fromDate == null) {
      delete payload.fromDate
    }

    if (!payload.status) {
      delete payload.status
    }

    if (!payload.issueType) {
      delete payload.issueType
    }

    if (payload.toDate == null) {
      delete payload.toDate
    }
    if (!payload.text) {
      delete payload.text
    }

    let response = await dispatch(getAllTellerSuspiciousReportsAction({ requestObj: payload }))

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setTellerSuspiciousReportsData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  const handleRefresh = () => {
    setTellerSuspiciousReportsData([])
    setTotalRecords(0)
    setFilterSelection({
      toDate: null,
      fromDate: null,
      text: '',
      issueType: '',
      status: ''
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
    setTellerSuspiciousReportsData([])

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
          <TellersuspiciousReportsFilters
            onRefreshClicked={handleRefresh}
            isSearchLoading={isSearchLoading}
            onSeachClick={handleSearch}
            filterSelection={filterSelection}
            setFilterSelection={setFilterSelection}
          />

          <Grid item xs={12} sm={12}>
            <TellerSuspiciousReportsTable
              totalRecords={totalRecords}
              pagination={pagination}
              onPagination={onPagination}
              data={tellerSuspiciousReportsData}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
export default AllTellerSuspiciousReportsPage
