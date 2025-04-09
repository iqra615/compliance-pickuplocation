'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-columns'
import { useEffect, useState } from 'react'
import CustomerAllInformationModal from '@/views/customer/detail/drawer'
import BeneficiaryAllInformationModal from '../detail/drawer'
import BusinessFullDetailDrawer from '@/views/business/detail/drawer'

const AllBeneficiariesTable = ({ isDashboardView, data, totalRecords, pagination, onPagination }) => {
  const [customerModal, setCustomerModal] = useState({
    customerId: null,
    isOpen: false
  })

  const [businessFullDetailModal, setBusinessFullDetailModal] = useState({
    isOpen: false,
    detail: false
  })
  const [beneficiaryDetail, setBeneficiaryDetail] = useState({
    isOPen: false,
    beneficiaryId: null,
    createdBy: null,
    type: null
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
  const onBusinessClick = rowData => {
    setBusinessFullDetailModal({
      isOpen: true,
      detail: {
        id: rowData.businessId
      }
    })
  }

  const onBeneficiaryClick = rowData => {
    if (rowData.id) {
      setBeneficiaryDetail({
        isOPen: true,
        beneficiaryId: rowData.id,
        createdBy: rowData.createdBy,
        type: rowData.type
      })
    }
  }

  const columns = TableColumn({ onBusinessClick, onBeneficiaryClick, onCustomerClick, isDashboardView })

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
      {beneficiaryDetail?.beneficiaryId && beneficiaryDetail?.isOPen && (
        <BeneficiaryAllInformationModal
          open={beneficiaryDetail.isOPen}
          createdBy={beneficiaryDetail.createdBy}
          type={beneficiaryDetail.type}
          handleReset={() => {
            setBeneficiaryDetail({
              beneficiaryId: null,
              isOpen: false,
              createdBy: null,
              type: null
            })
          }}
          beneficiaryId={beneficiaryDetail.beneficiaryId}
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

export default AllBeneficiariesTable
