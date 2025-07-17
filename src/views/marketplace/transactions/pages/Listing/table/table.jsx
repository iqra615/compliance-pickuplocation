'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-columns'
import { useEffect, useState } from 'react'
import TableColumnV2 from './table-columns'

const MarketplaceTransacationTable = ({ data, totalRecords, pagination, onPagination }) => {
  const columns = TableColumnV2({})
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
    </>
  )
}

export default MarketplaceTransacationTable
