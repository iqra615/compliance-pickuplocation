'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'

import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getAllBeneficiariesAction } from '@/redux/beneficiary/action'
import BeneficiariesFilters from './other-filters'
import AllBeneficiariesTable from '../table/table'

const AllBeneficiariesPage = ({ isDashboardView = false }) => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')
  const [filterSelection, setFilterSelection] = useState({
    text: '',
    country: '',
    payoutType: '',
    complianceStatus: isDashboardView ? 'Pending' : ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [beneficiariesData, setBeneficiariesData] = useState([])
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
      payoutType: filterSelection.payoutType,
      beneficiaryCountry: filterSelection.country,
      complianceStatus: filterSelection.complianceStatus
    }

    if (!payload.beneficiaryCountry) {
      delete payload.beneficiaryCountry
    }
    if (!payload.complianceStatus) {
      delete payload.complianceStatus
    }
    if (!payload.payoutType) {
      delete payload.payoutType
    }

    if (!payload.text) {
      delete payload.text
    }

    let response = await dispatch(getAllBeneficiariesAction({ requestObj: payload }))

    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setBeneficiariesData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  const handleRefresh = () => {
    setBeneficiariesData([])
    setTotalRecords(0)
    setFilterSelection({
      text: '',
      country: '',
      payoutType: '',
      complianceStatus: ''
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
    setBeneficiariesData([])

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
              Pending Beneficiaries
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
            <BeneficiariesFilters
              onRefreshClicked={handleRefresh}
              isSearchLoading={isSearchLoading}
              onSeachClick={handleSearch}
              filterSelection={filterSelection}
              setFilterSelection={setFilterSelection}
            />
          )}

          <Grid item xs={12} sm={12}>
            <AllBeneficiariesTable
              isDashboardView={isDashboardView}
              totalRecords={totalRecords}
              pagination={pagination}
              onPagination={onPagination}
              data={beneficiariesData}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
export default AllBeneficiariesPage
