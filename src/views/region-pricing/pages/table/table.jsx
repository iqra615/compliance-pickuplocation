'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-column'
import { useState } from 'react'

const RegionPricingTable = () => {
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10
  })

  const columns = TableColumn({})

  const handleChangePage = newPage => {}

  const handleChangeRowsPerPage = newRowsPerPage => {}

  const onRowClick = rowData => {}

  return (
    <>
      <SharedTable
        data={[]}
        columns={columns}
        pagination={pagination}
        totalRecords={0}
        handleChangePage={handleChangePage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        onRowClick={onRowClick}
      />
    </>
  )
}

export default RegionPricingTable
