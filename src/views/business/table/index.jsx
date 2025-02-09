'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-column'
import { useState } from 'react'
import CustomerAllInformationModal from '@/views/customer/detail/drawer'
import BusinessFullDetailDrawer from '../detail/drawer'

const BusinessTable = ({ isDashboardView, data, totalRecords, pagination, onPagination }) => {
  const [businessFullDetailModal, setBusinessFullDetailModal] = useState({
    isOpen: false,
    detail: false
  })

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
    if (rowData.customerId) {
      setCustomerModal({
        isOpen: true,
        customerId: rowData.customerId
      })
    }
  }

  const onBusinessClick = rowData => {
    setBusinessFullDetailModal({
      isOpen: true,
      detail: rowData
    })
  }

  const columns = TableColumn({ onBusinessClick, onCustomerClick, isDashboardView })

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
              isOpen: false
            })
          }}
          customerId={customerModal.customerId}
        />
      )}
      {businessFullDetailModal.isOpen && businessFullDetailModal.detail && (
        <BusinessFullDetailDrawer
          businessData={businessFullDetailModal.detail}
          open={businessFullDetailModal.isOpen}
          handleReset={() => {
            setBusinessFullDetailModal({
              isOpen: false,
              detail: null
            })
          }}
        />
      )}
    </>
  )
}

export default BusinessTable
