'use client'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Card, CardContent, Tab } from '@mui/material'
import { useState } from 'react'
import RegionPricingPaymentCrossBorder from './payment-cross-border'

const PaymentTypeTabs = () => {
  const [value, setValue] = useState('quick_view')

  const handleTabChange = (event, newValue) => {
    setValue(newValue)
  }

  return (
    <Card>
      <TabContext value={value}>
        <TabList
          sx={{
            backgroundColor: '#F3F4F6' // dark:bg-gray-800 equivalent
          }}
          variant='scrollable'
          onChange={handleTabChange}
          className='border-be'
        >
          <Tab label='Payments - Cross border' value='quick_view' />
          <Tab label='Payments Bank - Local' value='market_news' />
          <Tab label='Conversions' value='detlivery_status' />
        </TabList>

        <CardContent>
          <TabPanel value='quick_view'>
            <RegionPricingPaymentCrossBorder />
          </TabPanel>
          <TabPanel value='market_news'>
            <RegionPricingPaymentCrossBorder />
          </TabPanel>
          <TabPanel value='detlivery_status'>
            <RegionPricingPaymentCrossBorder />
          </TabPanel>
        </CardContent>
      </TabContext>
    </Card>
  )
}

export default PaymentTypeTabs
