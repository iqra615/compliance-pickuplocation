import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // This defaults to localStorage for web
import AuthUserSlice from './user/slice'
import LookupSlice from './lookup/slice'
import { combineReducers } from 'redux'

// Create a rootReducer if you have multiple slices, for now, it's just AuthUserSlice
const rootReducer = combineReducers({
  authUser: AuthUserSlice,
  LookupSlice: LookupSlice
})

// Persist configuration for redux-persist
const persistConfig = {
  key: 'root', // The key for the persisted data in storage
  version: 1, // Optional version of the persisted data
  storage, // Specifies localStorage (for web)
  whitelist: ['authUser'] // Specify which slices of state should be persisted (only persist authUser)
}

// Create a persisted reducer using the persistConfig and rootReducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Create the Redux store with the persisted reducer
export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    })
})

// Create a persistor to be used in the application
export const persistor = persistStore(store)
