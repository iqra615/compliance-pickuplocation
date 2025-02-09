'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-columns'
import { useEffect, useState } from 'react'
import SuspiciousReportDetailDrawer from '../detail/drawer'

const TellerSuspiciousReportsTable = ({ data, totalRecords, pagination, onPagination }) => {
  const [suspiciousDetailModal, setSuspiciousDetailModal] = useState({
    isOpen: false,
    susReportId: null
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

  const onSuspiciousReportClick = rowData => {
    if (rowData.id) {
      setSuspiciousDetailModal({
        isOpen: true,
        susReportId: rowData.id,
        createdBy: rowData.createdBy
      })
    }
  }
  const columns = TableColumn({ onSuspiciousReportClick })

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

      {suspiciousDetailModal.isOpen && suspiciousDetailModal.susReportId && (
        <SuspiciousReportDetailDrawer
          susReportId={suspiciousDetailModal.susReportId}
          open={suspiciousDetailModal.isOpen}
          handleReset={() => {
            setSuspiciousDetailModal({
              isOpen: false,
              susReportId: null,
              createdBy: null
            })
          }}
        />
      )}
    </>
  )
}

export default TellerSuspiciousReportsTable
