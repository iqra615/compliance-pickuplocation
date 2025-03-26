import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { Box, IconButton, MenuItem, Select } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import ArrowDownIcon from '@assets/icons/svgs/arrow-down-small.svg'
import { useSelector } from 'react-redux'
import ComplianceDecisionModal from '@/views/shared/compliance-decision/modal'
import { ComplianceStatusEnum, Modules } from '@/utils/enums/enums'
import { transactionCompliaceDecisionAction } from '@/redux/transaction/action'
import { customerCompliaceDecisionAction } from '@/redux/customer/action'
import { beneficiaryCompliaceDecisionAction } from '@/redux/beneficiary/action'
import { businessCompliaceDecisionAction } from '@/redux/business/action'

const ComplianceStatusDropDown = ({ id, module, defaultvalue = '' }) => {
  const prevComplianceStatus =
    defaultvalue == ComplianceStatusEnum.Reviewing ? ComplianceStatusEnum.OnHold : defaultvalue
  const { complianceStatus } = useSelector(state => state.LookupSlice)
  const [selectedValue, setSelectedValue] = useState(prevComplianceStatus)
  const [openCompliaceModal, setOpenCompliaceModal] = useState(false)
  const [isFinalSubmiting, setIsFinalSubmiting] = useState(false)
  const [newStatus, setnewStatus] = useState('')
  const dispatch = useDispatch()

  const isDisabled =
    module == Modules.TRANSACTION && (prevComplianceStatus == 'Approved' || selectedValue == 'Approved')
  const handleChange = e => {
    const newValue = e.target.value
    setnewStatus(newValue)
    setOpenCompliaceModal(true)
  }

  const onFinalSubmit = (newStatus, notes) => {
    setIsFinalSubmiting(true)

    if (module == Modules.TRANSACTION) {
      const paylaod = {
        transactionId: id,
        decision: newStatus,
        notes: notes
      }
      dispatch(transactionCompliaceDecisionAction(paylaod)).then(resp => {
        if (resp?.payload?.status === 200) {
          setSelectedValue(newStatus)
          setnewStatus('')
          setOpenCompliaceModal(false)
        }
        setIsFinalSubmiting(false)
      })
    } else if (module == Modules.CUSTOMER) {
      const paylaod = {
        id: id,
        status: newStatus,
        notes: notes
      }
      dispatch(customerCompliaceDecisionAction(paylaod)).then(resp => {
        if (resp?.payload?.status === 200) {
          setSelectedValue(newStatus)
          setnewStatus('')
          setOpenCompliaceModal(false)
        }
        setIsFinalSubmiting(false)
      })
    } else if (module == Modules.BUSINESS) {
      const paylaod = {
        id: id,
        status: newStatus,
        notes: notes
      }
      dispatch(businessCompliaceDecisionAction(paylaod)).then(resp => {
        if (resp?.payload?.status === 200) {
          setSelectedValue(newStatus)
          setnewStatus('')
          setOpenCompliaceModal(false)
        }
        setIsFinalSubmiting(false)
      })
    } else if (module == Modules.BENEFICIARY) {
      const paylaod = {
        id: id,
        status: newStatus,
        notes: notes
      }
      dispatch(beneficiaryCompliaceDecisionAction(paylaod)).then(resp => {
        if (resp?.payload?.status === 200) {
          setSelectedValue(newStatus)
          setnewStatus('')
          setOpenCompliaceModal(false)
        }
        setIsFinalSubmiting(false)
      })
    }
  }

  const renderStatusIcon = status => {
    const statusColors = {
      Approved: 'green',
      OnHold: 'orange',
      Rejected: 'red',
      Pending: 'orange'
    }

    return (
      <IconButton
        sx={{
          backgroundColor: statusColors[status],
          width: 15,
          height: 15,
          borderRadius: '50%',
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      />
    )
  }

  return (
    <>
      <Select
        value={selectedValue}
        defaultValue={prevComplianceStatus}
        disabled={isDisabled}
        onChange={handleChange}
        size='small'
        sx={{
          height: 25, // Decrease the height of the Select box
          padding: '0 10px' // Optional: Adjust padding if necessary
        }}
        IconComponent={ArrowDownIcon}
        // onChange={e => handleComplianceStatusChange(e, row.id)}
      >
        {complianceStatus.map((value, index) => {
          return (
            <MenuItem key={index} value={value}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {renderStatusIcon(value)}
                <Box sx={{ ml: 1 }}>{value}</Box>
              </Box>
            </MenuItem>
          )
        })}
      </Select>

      {openCompliaceModal && (
        <ComplianceDecisionModal
          isFinalSubmiting={isFinalSubmiting}
          complianceStatus={complianceStatus}
          onFinish={onFinalSubmit}
          open={openCompliaceModal}
          setOpen={setOpenCompliaceModal}
          data={{ prevStatus: prevComplianceStatus, newStatus: newStatus }}
        />
      )}
    </>
  )
}

export default ComplianceStatusDropDown
