import { Box, Grid, Typography } from '@mui/material'
import TransactionsPage from './Listing'
import MarketplaceTransactionsPage from './Listing'

const MarketplaceTransactionMainPage = ({ title = '', transactionType = '' }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} sm={12}>
        <Box sx={{ borderLeft: '4px solid red', pl: 2 }}>
          <Typography variant='h5' sx={{ textAlign: 'left' }}>
            {title}
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={12}>
        <MarketplaceTransactionsPage />
      </Grid>
    </Grid>
  )
}
export default MarketplaceTransactionMainPage
