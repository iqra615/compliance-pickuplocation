import { createSlice } from '@reduxjs/toolkit'
import { loginAction } from './action'
import Cookies from 'js-cookie'
import { getCurrentDomain } from '@/utils/baseUrls'

const initialState = {
  userInfo: null,
  authorization: [],
  teller: null
}

export const AuthUserSlice = createSlice({
  name: 'authUser',
  initialState: initialState,
  extraReducers: builder => {
    builder.addCase(loginAction.fulfilled, (state, { payload }) => {
      const { token, ...rest } = payload?.data
      Cookies.set('authToken', token, {
        path: '/',
        secure: false,
        domain: getCurrentDomain(),
        SameSite: 'Strict',
        expires: 7
      })

      // Cookies.set('authToken', token, {
      //   path: '/',
      //   secure: false,
      //   domain: CURRENT_ENVIRONMENT == LOCAL_DEV_ENVIRONMENT ? LOCAL_DOMAIN : LIVE_DOMAIN,
      //   SameSite: 'Strict',
      //   expires: 7
      // })

      state.userInfo = rest
      localStorage.setItem('userInfo', JSON.stringify(rest))
      window.location.href = '/home'
    })
    builder.addCase(loginAction.pending, (state, { payload }) => {})
    builder.addCase(loginAction.rejected, (state, { payload }) => {})
  },
  reducers: {
    setUserInfoReducer: (state, { payload }) => {
      const teller = payload?.teller
      state.authorization = teller?.authorization
      state.teller = teller
      state.userInfo = payload
    },
    logoutAction: (state, { payload }) => {
      state.userInfo = null
      // logout()
    }
  }
})

export const { logoutAction, setUserInfoReducer } = AuthUserSlice.actions
export default AuthUserSlice.reducer
