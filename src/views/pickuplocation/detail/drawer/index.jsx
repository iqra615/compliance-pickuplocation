'use client'

import { Divider, Drawer, IconButton, Typography } from '@mui/material'
import CloseIcon from '@assets/icons/svgs/close.svg'


const PickupLocationFullDetailDrawer = ({
                                          locationData = null,
                                          open,
                                          handleReset,
                                          disableApi = false,
                                        }) => {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleReset}
      variant="temporary"
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 500, md: 600 },
          p: 3,
        },
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <Typography variant="h6" className="font-semibold">
          Pickup Location Details
        </Typography>
        <IconButton size="small" onClick={handleReset}>
          <CloseIcon />
        </IconButton>
      </div>
      <Divider className="mb-4" />

    </Drawer>
  )
}

export default PickupLocationFullDetailDrawer
