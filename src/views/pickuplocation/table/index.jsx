'use client'

import { Card, CardContent, CardHeader, CircularProgress, Divider, Grid, Typography } from '@mui/material'

import SharedTable from '@/components/shared/table-pagination' // The shared table with pagination functionality
import TableColumn from './table-column' // Table column definitions for pickup locations
import { useState } from 'react'
import PickupLocationDetailDrawer from '../detail/drawer' // The drawer component for showing pickup location details

const PickupLocationTable = ({ isDashboardView, data, totalRecords, pagination, onPagination }) => {
  // State for controlling the visibility of the detail drawer and storing the selected pickup location details
  const [pickupDetailModal, setPickupDetailModal] = useState({
    isOpen: false,
    detail: null,
  })

  const handleSelect = rowData => {}

  // Pagination page change handler
  const handleChangePage = (newPage) => {
    const newPag = {
      ...pagination,
      pageNumber: newPage + 1, // Adjust pagination since backend is typically 1-based (UI may be 0-based)
    }
    onPagination(newPag) // Notify the parent component about the pagination change
  }

  // Pagination rows per page change handler
  const handleChangeRowsPerPage = (newRowsPerPage) => {
    const newPag = {
      ...pagination,
      pageSize: newRowsPerPage, // Update the page size when the user selects a different value
    }
    onPagination(newPag) // Notify the parent component about the rows per page change
  }

  // Handler to open the detail drawer when a row is clicked (pickup location details)
  const onPickupClick = (rowData) => {
    setPickupDetailModal({
      isOpen: true,
      detail: rowData, // Set the detail to be displayed in the drawer
    })
  }

  // Generate columns for the table with the pickup click handler and dashboard view flag
  const columns = TableColumn({ onPickupClick, isDashboardView })

  return (
    <>
      {/* SharedTable is the table component with pagination */}
      <SharedTable
        data={data} // Data for the table (pickup locations)
        columns={columns} // Columns for the table
        pagination={pagination} // Pagination state (pageNumber, pageSize)
        totalRecords={totalRecords} // Total number of records for pagination
        handleChangePage={handleChangePage} // Handler for page change
        handleChangeRowsPerPage={handleChangeRowsPerPage} // Handler for rows per page change
        onRowClick={() => {}} // Optional: handle when a row is selected (currently unused)
      />

      {/* PickupLocationDetailDrawer will open when isOpen is true */}
      {pickupDetailModal?.pickupData && pickupDetailModal?.isOpen && (
        <PickupLocationDetailDrawer
          open={pickupDetailModal.isOpen}
          handleReset={() => {
            setPickupDetailModal({
              isOpen: false,
              pickupData: null, // Reset the selected pickup data when the drawer is closed
            });
          }}
          pickupData={pickupDetailModal.pickupData} // Pass the selected pickup location details to the drawer

        />
      )}

    </>
  )
}

export default PickupLocationTable
