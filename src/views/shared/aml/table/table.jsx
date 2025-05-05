'use client'

import { useEffect, useState } from 'react'
import AmlReportTableColumn from './table-columns'
import { useDispatch } from 'react-redux'
import { findAmlsByIdAction } from '@/redux/customer/action'
import SharedTableWithoutPagination from '@/components/shared/table-without-pagination'

const AmlReportTable = ({ fileName = '', requesterId = null }) => {
  const [amlReportData, setAmlReportData] = useState([])
  const dispatch = useDispatch()
  const columns = AmlReportTableColumn({ fileName })

  const fetchAmlReport = requesterId => {
    dispatch(findAmlsByIdAction(requesterId)).then(res => {
      if (res?.payload?.status == 200) {
        const data = res?.payload?.data
        setAmlReportData(data)
      }
    })
  }

  useEffect(() => {
    if (requesterId) {
      fetchAmlReport(requesterId)
    }
  }, [])
  return (
    <>
      <SharedTableWithoutPagination
        allowPagination={false}
        data={amlReportData}
        columns={columns}
        onRowClick={() => {}}
      />
    </>
  )
}

export default AmlReportTable
