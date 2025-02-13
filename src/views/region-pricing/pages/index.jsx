import { Box, Card, CardContent, CardHeader, Divider, Grid } from '@mui/material'
import RegionPricingFilter from './filter'
import AddNewRegionPricingBtn from '../ui/add-new-region-btn'
import RegionPricingTable from './table/table'

const RegionPricingPage = () => {
  return (
    <>
      <Card className='bs-full '>
        <CardHeader
          sx={{
            padding: '10px'
          }}
          action={<AddNewRegionPricingBtn />}
        />
        <Divider />
        <CardContent sx={{ padding: '0px' }}>
          <Grid container>
            {/* <RegionPricingFilter /> */}

            <Grid item>
              <RegionPricingTable />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default RegionPricingPage
