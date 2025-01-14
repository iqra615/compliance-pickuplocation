'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-columns'
import { useEffect, useState } from 'react'
import CustomerAllInformationModal from '@/views/customer/detail/drawer'

const AllBeneficiariesTable = ({ isDashboardView, data, totalRecords, pagination, onPagination }) => {
  const [customerModal, setCustomerModal] = useState({
    customerId: null,
    isOpen: false
  })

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

  const onRowClick = () => {}

  useEffect(() => {}, [])

  const onCustomerClick = rowData => {
    if (rowData.customerId) {
      setCustomerModal({
        isOpen: true,
        customerId: rowData.customerId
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
        onRowClick={onRowClick}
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
    </>
  )
}

export default AllBeneficiariesTable
