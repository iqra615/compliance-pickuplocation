'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-column'
import CustomerAllInformationModal from '../detail/drawer'
import { useState } from 'react'

const CustomerTable = ({ isDashboardView, data, totalRecords, pagination, onPagination }) => {
  const [customerModal, setCustomerModal] = useState({
    customerId: null,
    isOpen: false,
    createdBy: null
  })
  const handleSelect = rowData => {}

  const handleChangePage = newPage => {
    const newPag = {
      ...pagination,
      pageNumber: newPage + 1
    }

    onPagination(newPag)
  }

  const handleChangeRowsPerPage = newRowsPerPage => {
    const newPag = {
      ...pagination,
      pageSize: newRowsPerPage
    }

    onPagination(newPag)
  }

  const onCustomerClick = rowData => {
    if (rowData.id) {
      setCustomerModal({
        isOpen: true,
        customerId: rowData.id,
        createdBy: rowData.createdBy
      })
    }
  }
  const columns = TableColumn({ onCustomerClick, isDashboardView })

  return (
    <>
      <SharedTable
        data={data}
        columns={columns}
        pagination={pagination}
        totalRecords={totalRecords}
        handleChangePage={handleChangePage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        onRowClick={handleSelect}
      />

      {customerModal?.customerId && customerModal?.isOpen && (
        <CustomerAllInformationModal
          open={customerModal.isOpen}
          handleReset={() => {
            setCustomerModal({
              customerId: null,
              isOpen: false,
              createdBy: null
            })
          }}
          createdBy={customerModal.createdBy}
          customerId={customerModal.customerId}
        />
      )}
    </>
  )
}

export default CustomerTable
