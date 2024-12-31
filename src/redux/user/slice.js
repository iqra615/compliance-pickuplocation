import { createSlice } from '@reduxjs/toolkit'
import { logout } from '@/utils/helpers'

const initialState = {
  userInfo: null,
  authorization: [],
  teller: null
}

export const AuthUserSlice = createSlice({
  name: 'authUser',
  initialState: initialState,
  extraReducers: builder => {},
  reducers: {
    setUserInfoReducer: (state, { payload }) => {
      state.userInfo = payload
    },
    logoutAction: (state, { payload }) => {
      state.userInfo = null
      logout()
    }
  }
})

export const { logoutAction, setUserInfoReducer } = AuthUserSlice.actions
export default AuthUserSlice.reducer
