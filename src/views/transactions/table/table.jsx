'use client'
import SharedTable from '@/components/shared/table-pagination'
import TableColumn from './table-columns'
import { useEffect, useState } from 'react'
import CustomerAllInformationModal from '@/views/customer/detail/drawer'
import BeneficiaryAllInformationModal from '@/views/beneficiary/detail/drawer'
import AllTransactionSummaryDrawer from '../detail/drawer'
import BusinessFullDetailDrawer from '@/views/business/detail/drawer'
import TableColumnV2 from './table-columnsV2'

const AllTransacationTable = ({
  transactionType,
  isReportableTransaction,
  isDashboardView,
  data,
  totalRecords,
  pagination,
  onPagination
}) => {
  const [customerModal, setCustomerModal] = useState({
    customerId: null,
    isOpen: false
  })

  const [businessFullDetailModal, setBusinessFullDetailModal] = useState({
    isOpen: false,
    detail: false
  })

  const [isTransacationDetailModal, setIsTransactionDetailModal] = useState({
    data: null,
    isAll: false
  })

  const [beneficiaryModal, setBeneficiaryModal] = useState({
    beneficiaryId: null,
    isOpen: false,
    type: null
  })

  const onCustomerClick = rowData => {
    if (rowData.customerId) {
      setCustomerModal({
        isOpen: true,
        customerId: rowData.customerId
      })
    }
  }
  const onBeneficiaryClick = rowData => {
    if (rowData.beneficiaryId) {
      setBeneficiaryModal({
        isOpen: true,
        beneficiaryId: rowData.beneficiaryId,
        type: rowData.beneficiaryType
      })
    }
  }

  const onTransactionClick = rowData => {
    if (rowData) {
      setIsTransactionDetailModal({
        data: rowData,
        isAll: true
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

  const columns = TableColumnV2({
    onTransactionClick,
    onCustomerClick,
    onBeneficiaryClick,
    onBusinessClick,
    isDashboardView,
    transactionType,
    isReportableTransaction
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

      {isTransacationDetailModal.isAll && isTransacationDetailModal.data && (
        <AllTransactionSummaryDrawer
          open={isTransacationDetailModal.isAll}
          data={isTransacationDetailModal.data}
          handleReset={() => {
            setIsTransactionDetailModal({
              ...isTransacationDetailModal,
              isAll: false,
              data: null
            })
          }}
        />
      )}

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
      {beneficiaryModal?.beneficiaryId && beneficiaryModal?.isOpen && (
        <BeneficiaryAllInformationModal
          open={beneficiaryModal.isOpen}
          type={beneficiaryModal.type}
          handleReset={() => {
            setBeneficiaryModal({
              beneficiaryId: null,
              isOpen: false,
              type: null
            })
          }}
          beneficiaryId={beneficiaryModal.beneficiaryId}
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

export default AllTransacationTable
