import React, { useEffect, useMemo } from 'react'
import { Typography } from '@mui/material'

import ComplianceStatusDropDown from '@/components/shared/compliance-status-selection'
import { getAllComplianceStatusAction } from '@/redux/lookup/action'
import { useDispatch } from 'react-redux'
import { Modules } from '@/utils/enums/enums'


// Column definitions for Pickup Location table
const PickupLocationTableColumn = ({ onPickupClick, isDashboardView }) => {
  const dispatch = useDispatch()

  // Fetch compliance statuses on mount for dropdown options, cache/use as needed
  useEffect(() => {
    dispatch(getAllComplianceStatusAction()).then(res => {
      if (res?.payload?.status === 200) {
        const data = res.payload.data
        // Optionally cache or use this compliance status data here
      }
    })
  }, [dispatch])

  // Memoize columns to avoid unnecessary recalculations on re-render
  const columns = useMemo(() => {
    if (!isDashboardView) {
      return [
        {
          header: 'Location Name',
          accessorKey: 'locationName',
          // Render clickable location name that triggers detail drawer
          cell: ({ row }) => (
            <Typography
              component="a"
              onClick={() => onPickupClick(row.original)}
              sx={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
            >
              {row.original.locationName || ''}
            </Typography>
          ),
        },
        {
          header: 'Address',
          accessorKey: 'address',
          cell: ({ getValue }) => <Typography>{getValue() || 'N/A'}</Typography>,
        },
        {
          header: 'City',
          accessorKey: 'city',
          cell: ({ getValue }) => <Typography>{getValue() || 'N/A'}</Typography>,
        },
        {
          header: 'Country',
          accessorKey: 'country',
          cell: ({ getValue }) => <Typography>{getValue() || 'N/A'}</Typography>,
        },
        {
          header: 'Contact Number',
          accessorKey: 'contactNumber',
          cell: ({ getValue }) => <Typography>{getValue() || 'N/A'}</Typography>,
        },
        {
          header: 'Status',
          accessorKey: 'status',
          cell: ({ row, getValue }) => {
            const value = getValue()
            const rowId = row.original.id
            return (
              <ComplianceStatusDropDown
                module={Modules.PICKUP_LOCATION} // Enum to specify the module context for dropdown
                key={rowId}
                id={rowId}
                defaultvalue={value}
              />
            )
          },
        },
        {
          header: 'Actions',
          accessorKey: '', // No accessor since this column is for action buttons
          cell: ({ row }) => (
            // Replace this with any action buttons like edit/delete if needed
            <button onClick={() => onPickupClick(row.original)}>
              Details

            </button>
          ),
        },
      ]
    }

    // Simpler view for dashboard, fewer columns
    return [
      {
        header: 'Location Name',
        accessorKey: 'locationName',
        cell: ({ row }) => (
          <Typography
            component="a"
            onClick={() => onPickupClick(row.original)}
            sx={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }}
          >
            {row.original.locationName || ''}
          </Typography>
        ),
      },
      {
        header: 'City',
        accessorKey: 'city',
        cell: ({ getValue }) => <Typography>{getValue() || 'N/A'}</Typography>,
      },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row, getValue }) => {
          const value = getValue()
          const rowId = row.original.id
          return (
            <ComplianceStatusDropDown
              module={Modules.PICKUP_LOCATION}
              key={rowId}
              id={rowId}
              defaultvalue={value}
            />
          )
        },
      },
    ]
  }, [onPickupClick, isDashboardView])

  return columns
}

export default PickupLocationTableColumn
