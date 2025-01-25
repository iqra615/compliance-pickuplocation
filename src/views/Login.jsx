'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import { useRouter } from 'next/navigation'

// MUI Imports
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import { CircularProgress } from '@mui/material'

import EyeOpen from '@assets/icons/svgs/eye-open.svg'
import EyeClose from '@assets/icons/svgs/eye-close.svg'
// Third-party Imports
import classnames from 'classnames'

// Component Imports
import Link from '@components/Link'
import Logo from '@components/layout/shared/Logo'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import { useImageVariant } from '@core/hooks/useImageVariant'
import { useSettings } from '@core/hooks/useSettings'

import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useDispatch } from 'react-redux'
import { loginAction } from '@/redux/user/action'

const LoginV2 = ({ mode }) => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isFormSubmitting, setIsFormSubmitting] = useState(false)
  const dispatch = useDispatch()

  const validationSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().required('Password is required')
  })

  const handleSubmitLogin = values => {
    setIsFormSubmitting(true)
    const payload = {
      ...values
    }
    dispatch(loginAction(payload)).then(() => {
      setIsFormSubmitting(false)
    })
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmitLogin,
    onReset: () => {
      console.log('Form reset')
    }
  })

  // Vars
  const darkIllustration = '/images/illustrations/auth/v2-login-dark.png'
  const lightIllustration = '/images/illustrations/auth/v2-login-light.jpeg'

  // Hooks
  const { settings } = useSettings()
  const characterIllustration = useImageVariant(mode, lightIllustration, darkIllustration)

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-backgroundPaper p-6'>
      <Link className='mb-4'>
        <Logo />
      </Link>
      <div className='flex flex-col items-center bg-white rounded-md shadow-lg w-full max-w-sm p-6'>
        <Typography variant='h5'>{`Welcome to ${themeConfig.templateName}`}</Typography>
        <Typography variant='body2' className='mb-2'>
          Please sign in to your account
        </Typography>
        <form noValidate autoComplete='off' onSubmit={formik.handleSubmit} className='flex flex-col gap-4 w-full'>
          <TextField
            autoFocus
            fullWidth
            label='Email'
            name='email'
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField
            fullWidth
            label='Password'
            name='password'
            type={isPasswordShown ? 'text' : 'password'}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <IconButton
                    size='small'
                    edge='end'
                    onClick={handleClickShowPassword}
                    onMouseDown={e => e.preventDefault()}
                  >
                    {isPasswordShown ? <EyeOpen /> : <EyeClose />}
                    {/* <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} /> */}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
          <Button
            sx={{
              backgroundColor: '#bd041d'
            }}
            disabled={isFormSubmitting}
            fullWidth
            variant='contained'
            type='submit'
          >
            {isFormSubmitting ? <CircularProgress size={24} color='inherit' /> : 'Log In'}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default LoginV2
