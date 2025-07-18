'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-columns'
import { useEffect, useState } from 'react'
import TableColumnV2 from './table-columns'
import MarketplaceConversionDrawer from '../../drawer/drawer'

const MarketplaceTransacationTable = ({ data, totalRecords, pagination, onPagination }) => {
  const [showDetails, setShowDetails] = useState(false)
  const [selectedRowData, setSelectedRowData] = useState(null)

  const handleDetailsClick = rowData => {
    console.log('Row data clicked:', rowData)
    setSelectedRowData(rowData)
    setShowDetails(true)
  }

  const handleDownloadPDF = id => {
    console.log('SELECTED REPORT: ', id)
  }

  const columns = TableColumnV2({ handleDetailsClick, handleDownloadPDF })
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

      {showDetails && (
        <MarketplaceConversionDrawer
          data={selectedRowData}
          open={showDetails}
          handleReset={() => setShowDetails(false)}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  )
}

export default MarketplaceTransacationTable
