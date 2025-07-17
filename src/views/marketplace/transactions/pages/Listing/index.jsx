'use client'
import { Card, CardContent, CardHeader, Divider, Grid, Typography } from '@mui/material'
import AllTransacationTable from '../table/table'
import useTransactionData from '../../hooks/useTransactionsData'
import TransactionFilters from './filters/other-filters'
import TransactionOtherFilters from './filters/search-filter'

const TransactionsPage = ({
  isReportableTransaction = false,
  requesterId = null,
  isDashboardView = false,
  transactionType = null
}) => {
  const { transactionData, pagination, setPagination, totalRecords, fetchData } = useTransactionData()
  return (
    <Card className='bs-full '>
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
export default TransactionsPage
