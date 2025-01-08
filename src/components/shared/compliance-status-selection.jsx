import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { MenuItem, Select } from '@mui/material'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import ArrowDownIcon from '@assets/icons/svgs/arrow-down-small.svg'
import { useSelector } from 'react-redux'

const ComplianceStatusDropDown = ({ defaultvalue = '' }) => {
  const { complianceStatus } = useSelector(state => state.LookupSlice)

  return (
    <>
      <Select
        defaultValue={defaultvalue}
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
              {value}
            </MenuItem>
          )
        })}
      </Select>
    </>
  )
}

export default ComplianceStatusDropDown
