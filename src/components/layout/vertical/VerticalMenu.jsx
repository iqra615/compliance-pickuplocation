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

import DashboardIcon from '@assets/icons/navbar/dashboard.svg'
import TransactionStatusIcon from '@assets/icons/navbar/transaction-status.svg'

// Icons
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

  const hasCustomerPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.CUSTOMER)
  const hasBeneficiaryPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.BENEFICIARY)
  const hasBusinessPermissionPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.BUSINESS)
  const hasTransactionStatusPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.TRANSACTION_STATUS)
  const hasSuspeciousReportPermission = useUserPermissionByFeatureEnum(featurePermissionEnum.SUSPICIOUS_REPORT)

  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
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
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}
      <Menu
        popoutMenuOffset={{ mainAxis: 17 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <MenuItem
          href='/home'
          activeUrl='/home'
          icon={<DashboardIcon />}
          blackIcon={<DashboardWhiteIcon />}
          whiteIcon={<DashboardRedIcon />}
        >
          Dashboard
        </MenuItem>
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
        {/* <MenuItem
          href='/transactions'
          icon={<DashboardIcon />}
          blackIcon={<TransactionWhiteIcon />}
          whiteIcon={<TransactionRedIcon />}
        >
          Transaction
        </MenuItem> */}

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
                // fontSize: '0.75rem',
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
            <MenuItem
              href='/transactions/sendmoneytransaction'
              activeUrl='/transactions/sendmoneytransaction'
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              {'Send Money'}
            </MenuItem>
            <MenuItem
              href='/transactions/receivemoneytransaction'
              activeUrl='/transactions/receivemoneytransaction'
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              {'Receive Money'}
            </MenuItem>
            <MenuItem
              href='/transactions/conversion-transaction'
              activeUrl='/transactions/conversion-transaction'
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              Conversion
            </MenuItem>
            <MenuItem
              href='/transactions/topup-transaction'
              activeUrl='/transactions/topup-transaction'
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
            >
              {'Topup'}
            </MenuItem>
            <MenuItem
              href='/transactions/withdrawl-transaction'
              activeUrl='/transactions/withdrawl-transaction'
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
            >
              {'Withdraw'}
            </MenuItem>
          </SubMenu>
        )}

        {hasTransactionStatusPermission && (
          <SubMenu
            label={'Reportable Transactions '}
            icon={<DashboardIcon />}
            blackIcon={<TransactionWhiteIcon />}
            whiteIcon={<TransactionRedIcon />}
          >
            <MenuItem
              href='/reportable-transactions/all'
              activeUrl='/reportable-transactions/all'
              style={{
                // fontSize: '0.75rem',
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
            <MenuItem
              href='/reportable-transactions/sendmoneytransaction'
              activeUrl='/reportable-transactions/sendmoneytransaction'
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              {'Send Money'}
            </MenuItem>
            <MenuItem
              href='/reportable-transactions/receivemoneytransaction'
              activeUrl='/reportable-transactions/receivemoneytransaction'
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              {'Receive Money'}
            </MenuItem>
            <MenuItem
              href='/reportable-transactions/conversion-transaction'
              activeUrl='/reportable-transactions/conversion-transaction'
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              Conversion
            </MenuItem>
          </SubMenu>
        )}

        {hasTransactionStatusPermission && (
          <SubMenu
            label={'Marketplace'}
            icon={<DashboardIcon />}
            blackIcon={<TransactionWhiteIcon />}
            whiteIcon={<TransactionRedIcon />}
          >
            <MenuItem
              href={VerticalMenuRoutes.MARKETPALCE.REPORTABLE.CONVERSION}
              activeUrl={VerticalMenuRoutes.MARKETPALCE.REPORTABLE.CONVERSION}
              style={{
                // fontSize: '0.75rem',
                paddingTop: '4px',
                paddingBottom: '4px',
                marginLeft: '5px'
              }}
              icon={<DashboardIcon />}
              blackIcon={<TransactionWhiteIcon />}
              whiteIcon={<TransactionRedIcon />}
            >
              Conversion
            </MenuItem>
          </SubMenu>
        )}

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

        {/* <MenuItem href='/contacts' icon={<i className='ri-information-line' />}>
          Contacts
        </MenuItem>
        <MenuItem href='/report' icon={<i className='ri-information-line' />}>
          Report
        </MenuItem>
        <MenuItem href='/setting' icon={<i className='ri-information-line' />}>
          Setting
        </MenuItem> */}
      </Menu>
      {/* <Menu
          popoutMenuOffset={{ mainAxis: 17 }}
          menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
          renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
          renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
          menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
        >
          <GenerateVerticalMenu menuData={menuData(dictionary, params)} />
        </Menu> */}
    </ScrollWrapper>
  )
}

export default VerticalMenu
