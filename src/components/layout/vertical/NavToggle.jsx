'use client'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import MenuIcon from '@assets/icons/svgs/menu.svg'

const NavToggle = () => {
  // Hooks
  const { toggleVerticalNav, isBreakpointReached } = useVerticalNav()

  const handleClick = () => {
    toggleVerticalNav()
  }

  return (
    <>
      {/* <i className='ri-menu-line text-xl cursor-pointer' onClick={handleClick} /> */}
      {/* Comment following code and uncomment above code in order to toggle menu on desktop screens as well */}
      {isBreakpointReached && <MenuIcon className='cursor-pointer' onClick={handleClick} />}
    </>
  )
}

export default NavToggle
