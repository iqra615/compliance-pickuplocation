import React, { useEffect, useMemo, useState } from 'react'
import { Typography } from '@mui/material'
import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { Modules } from '@/utils/enums/enums'

const TableColumn = ({ onCustomerClick = () => {}, onBeneficiaryClick = () => {} }) => {
  const [complianceStatusState, setComplianceStatusState] = useState([])
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllComplianceStatusAction()).then(res => {
      if (res?.payload?.status === 200) {
        const data = res?.payload?.data
        setComplianceStatusState(data)
      }
    })
  }, [])

  const columns = useMemo(
    () => [
      {
        header: 'Issue Type',
        accessorKey: 'issueType',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Incident Description',
        accessorKey: 'incidentDescription',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },
      {
        header: 'Incident Date',
        accessorKey: 'incidentDate',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      },

      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue }) => {
          const value = getValue()
          return <Typography>{value || ''}</Typography>
        }
      }
    ],
    []
  )

  return columns
}

export default TableColumn
