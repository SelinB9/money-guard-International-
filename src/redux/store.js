// src/redux/store.js
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage
import { globalReducer } from './global/globalSlice';

// Kendi Slicer'larınızı importu
import {financeReducer} from './finance/financeSlice';
import currencyReducer from './currency/currencySlice';
import { authReducer } from './auth/authSlice';

// 1. Redux Persist Konfigürasyonu
const persistConfig = {
  key: 'moneyguard', 
  storage,
  whitelist: ['auth','finance'], // Hem auth (token) hem de finance (incomeCategoryId) kalıcı olsun
};

// 2. Tüm Reducer'ları Birleştirme
const rootReducer = combineReducers({
  auth: authReducer,
  finance: financeReducer,
  currency: currencyReducer,
  global: globalReducer,
});

// 3. Persist Reducer'ı Oluşturma
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Store'u Yapılandırma
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 5. Persistor'ı Oluşturma
export const persistor = persistStore(store);