'use client'
import React, { useState, useEffect } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import TablePagination from '@mui/material/TablePagination'

import { rankItem } from '@tanstack/match-sorter-utils'

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
  getPaginationRowModel,
  getSortedRowModel
} from '@tanstack/react-table'

// Third-party Imports
import classnames from 'classnames'

import tableStyles from '@core/styles/table.module.css'

// Fuzzy filter logic
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)

  addMeta({
    itemRank
  })

  return itemRank.passed
}

const SharedTable = ({
  data,
  columns,
  totalRecords,
  pagination,
  handleChangePage,
  handleChangeRowsPerPage,
  onRowClick = () => {}
}) => {
  const [rowSelection, setRowSelection] = useState({})
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')

  console.log(pagination, filteredData, data)
  // Effect to watch data changes and update filtered data
  useEffect(() => {
    setFilteredData(data)
  }, [data])

  const table = useReactTable({
    data: filteredData,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter
    },
    state: {
      rowSelection,
      globalFilter
    },
    initialState: {
      pagination: {
        pageSize: pagination.pageSize
      }
    },
    enableRowSelection: true,
    globalFilterFn: fuzzyFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
  })

  return (
    <>
      <Card>
        <div className='overflow-x-auto'>
          <table className={tableStyles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id} style={{ blockSize: '20px' }}>
                      {header.isPlaceholder ? null : (
                        <>
                          <div
                            className={classnames({
                              'flex items-center': header.column.getIsSorted(),
                              'cursor-pointer select-none': header.column.getCanSort()
                            })}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {{
                              asc: <i className='ri-arrow-up-s-line text-xl' />,
                              desc: <i className='ri-arrow-down-s-line text-xl' />
                            }[header.column.getIsSorted()] ?? null}
                          </div>
                        </>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            {table.getFilteredRowModel().rows.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                    No data available
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {table
                  .getRowModel()
                  .rows.slice(0, pagination.pageSize)
                  .map(row => {
                    return (
                      <tr
                        key={row.id}
                        style={{
                          cursor: 'pointer'
                        }}
                        className={classnames({ selected: row.getIsSelected() })}
                        onMouseEnter={e => {
                          e.currentTarget.style.backgroundColor = 'black'
                          e.currentTarget.style.color = 'white'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.backgroundColor = row.getIsSelected() ? 'gray' : 'transparent'
                          e.currentTarget.style.color = row.getIsSelected() ? 'white' : 'black'
                        }}
                        onClick={() => onRowClick(row.original)}
                      >
                        {row.getVisibleCells().map(cell => (
                          <td style={{ blockSize: '15px' }} key={cell.id}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            )}
          </table>
        </div>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component='div'
          className='border-bs'
          count={totalRecords}
          rowsPerPage={pagination.pageSize}
          page={pagination.pageNumber - 1}
          SelectProps={{
            inputProps: { 'aria-label': 'rows per page' }
          }}
          onPageChange={(_, page) => {
            handleChangePage(page) // Trigger page change handler in the parent
          }}
          onRowsPerPageChange={e => {
            handleChangeRowsPerPage(Number(e.target.value))
            table.setPageSize(Number(e.target.value))
          }}
        />{' '}
      </Card>
    </>
  )
}

export default SharedTable
