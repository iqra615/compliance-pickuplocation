'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'

import useTransactionData from '../../hooks/useTransactionsData'
import TransactionFilters from './filters/other-filters'
import TransactionOtherFilters from './filters/search-filter'
import MarketplaceTransacationTable from './table/table'

const MarketplaceTransactionsPage = ({}) => {
  const { transactionData, pagination, setPagination, totalRecords, fetchData } = useTransactionData()
  return (
    <Card className='bs-full '>
      <CardContent sx={{ padding: '0px' }}>
        <Grid container>
          {/* <TransactionFilters
            onRefreshClicked={handleRefresh}
            isSearchLoading={isSearchLoading}
            onSeachClick={handleSearch}
            filterSelection={filterSelection}
            setFilterSelection={setFilterSelection}
            isReportableTransaction={isReportableTransaction}
          /> */}

          {/* <TransactionOtherFilters onCSVBtnClicked={onCSVBtnClicked} isGenratingReport={isGenratingReport} /> */}

          <Grid item xs={12} sm={12}>
            <MarketplaceTransacationTable
              totalRecords={totalRecords}
              pagination={pagination}
              onPagination={setPagination}
              data={transactionData}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
export default MarketplaceTransactionsPage
