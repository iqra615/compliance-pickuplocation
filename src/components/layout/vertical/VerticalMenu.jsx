// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Component Imports
import { Menu, MenuItem, SubMenu } from '@menu/vertical-menu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'

// Icons
import DashboardIcon from '@assets/icons/navbar/dashboard.svg'
import TransactionStatusIcon from '@assets/icons/navbar/transaction-status.svg'

// Icons for Menu Items
import DashboardWhiteIcon from '@assets/icons/navbar/white/dashboard.svg'
import DashboardRedIcon from '@assets/icons/navbar/red/dashboard.svg'

import CustomerWhiteIcon from '@assets/icons/navbar/white/customer.svg'
import CustomerRedIcon from '@assets/icons/navbar/red/customer.svg'

import BeneficiaryWhiteIcon from '@assets/icons/navbar/white/beneficiary.svg'
import BeneficiaryRedIcon from '@assets/icons/navbar/red/beneficiary.svg'

import BusinessWhiteIcon from '@assets/icons/navbar/white/business.svg'
import BusinessRedIcon from '@assets/icons/navbar/red/business.svg'

import TransactionWhiteIcon from '@assets/icons/navbar/white/transaction.svg'
import TransactionRedIcon from '@assets/icons/navbar/red/transaction.svg'

import SuspiciousActivityWhiteIcon from '@assets/icons/navbar/white/suspicious-report.svg'
import SuspiciousActivityRedIcon from '@assets/icons/navbar/red/suspicious-report.svg'

import PickupLocationWhiteIcon from '@assets/icons/navbar/white/pickuplocation.svg'  // Added Pickup Location Icon
import PickupLocationRedIcon from '@assets/icons/navbar/red/pickuplocation.svg'// Added Pickup Location Red Icon

import RightArrowIcon from '@assets/icons/svgs/ri-arrow-right-line.svg'

import useUserPermissionByFeatureEnum from '@/custom-hooks/feature-permission'
import { featurePermissionEnum } from '@/utils/permisionEnums'
import { VerticalMenuRoutes } from '@/data/navigation/verticalMenuData'

const RenderExpandIcon = ({ open, transitionDuration }) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <RightArrowIcon />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ scrollMenu }) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  // Permissions
  const hasCustomerPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.CUSTOMER)
  const hasBeneficiaryPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.BENEFICIARY)
  const hasBusinessPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.BUSINESS)
  const hasTransactionStatusPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.TRANSACTION_STATUS)
  const hasSuspeciousReportPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.SUSPICIOUS_REPORT)
  const hasPickupLocationPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.PICKUP_LOCATION)  // Added Pickup Location Permission

  return (
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
          className: 'bs-full overflow-y-auto overflow-x-hidden',
          onScroll: container => scrollMenu(container, false)
        }
        : {
          options: { wheelPropagation: false, suppressScrollX: true },
          onScrollY: container => scrollMenu(container, true)
        })}
    >
      <Menu
        popoutMenuOffset={{ mainAxis: 17 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        {/* Existing Menu Items */}
        <MenuItem
          href='/home'
          activeUrl='/home'
          icon={<DashboardIcon />}
          blackIcon={<DashboardWhiteIcon />}
          whiteIcon={<DashboardRedIcon />}
        >
          Dashboard
        </MenuItem>

        {/* Customer */}
        {hasCustomerPermissionPermission && (
          <MenuItem
            href='/customers'
            activeUrl='/customers'
            icon={<DashboardIcon />}
            blackIcon={<CustomerWhiteIcon />}
            whiteIcon={<CustomerRedIcon />}
          >
            Customer
          </MenuItem>
        )}

        {/* Business */}
        {hasBusinessPermissionPermission && (
          <MenuItem
            href='/business'
            activeUrl='/business'
            icon={<DashboardIcon />}
            blackIcon={<BusinessWhiteIcon />}
            whiteIcon={<BusinessRedIcon />}
          >
            Business
          </MenuItem>
        )}

        {/* Beneficiary */}
        {hasBeneficiaryPermissionPermission && (
          <MenuItem
            href='/beneficiary'
            activeUrl='/beneficiary'
            icon={<DashboardIcon />}
            blackIcon={<BeneficiaryWhiteIcon />}
            whiteIcon={<BeneficiaryRedIcon />}
          >
            Beneficiary
          </MenuItem>
        )}

        {/* Pickup Location (NEW) */}

          <MenuItem
            href='/pickuplocation'  // Adjust path if necessary
            activeUrl='/pickuplocation'
            icon={<DashboardIcon />}
            blackIcon={<PickupLocationWhiteIcon />}
            whiteIcon={<PickupLocationRedIcon />}
          >
            Pickup Location
          </MenuItem>


        {/* Transaction Status */}
        {hasTransactionStatusPermission && (
          <SubMenu
            label={'Transactions Status'}
            icon={<DashboardIcon />}
            blackIcon={<TransactionWhiteIcon />}
            whiteIcon={<TransactionRedIcon />}
          >
            <MenuItem
              href='/transactions/all'
              activeUrl='/transactions/all'
              style={{
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              {'All Transactions'}
            </MenuItem>
            {/* Other Transaction Menu Items */}
          </SubMenu>
        )}

        {/* Suspicious Reports */}
        {hasSuspeciousReportPermission && (
          <MenuItem
            href='/teller-suspicious-reports'
            icon={<DashboardIcon />}
            blackIcon={<SuspiciousActivityWhiteIcon />}
            whiteIcon={<SuspiciousActivityRedIcon />}
          >
            Suspicious Reports
          </MenuItem>
        )}

        {/* More Menu Items can go here */}
      </Menu>
    </ScrollWrapper>
  )
}

export default VerticalMenu
