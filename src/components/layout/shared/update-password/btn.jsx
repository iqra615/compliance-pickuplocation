import { useState } from 'react'
import UpdateUserPasswordModal from './modal'
import { MenuItem, Typography } from '@mui/material'
import PasswordIcon from '@assets/icons/svgs/password.svg'

const UpdatePassowrdBtn = () => {
  const [isOpenUpdatePassword, setIsOpenUpdatePassword] = useState(false)
  return (
    <>
      <MenuItem className='gap-2 pli-4' onClick={e => setIsOpenUpdatePassword(true)}>
        <PasswordIcon width={'20px'} />
        <Typography color='text.primary'>Update Password</Typography>
      </MenuItem>

      {isOpenUpdatePassword && (
        <UpdateUserPasswordModal open={isOpenUpdatePassword} setOpen={setIsOpenUpdatePassword} />
      )}
    </>
  )
}
export default UpdatePassowrdBtn
