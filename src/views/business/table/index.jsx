'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-column'

const BusinessTable = ({ isDashboardView, data, totalRecords, pagination, onPagination }) => {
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
    </>
  )
}

export default BusinessTable
