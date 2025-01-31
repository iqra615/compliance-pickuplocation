import { createSlice } from '@reduxjs/toolkit'

import { getAllComplianceStatusAction } from './action'

const initialState = {
  complianceStatus: []
}

export const LookupSlice = createSlice({
  name: 'LookupSlice',
  initialState: initialState,
  extraReducers: builder => {
    builder.addCase(getAllComplianceStatusAction.fulfilled, (state, { payload }) => {
      state.complianceStatus = payload.data
    })
  },
  reducers: {}
})

export const {} = LookupSlice.actions
export default LookupSlice.reducer
