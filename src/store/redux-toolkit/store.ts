// biome-ignore assist/source/organizeImports: <ignore>
import { configureStore,   } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from './api/baseApi';
import { setupAuthListeners } from './listeners/auth.listeners';
import {listenerMiddleware} from './listenerMiddleware'
import { rootReducer } from "./rootReducer";



export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    })
      .prepend(listenerMiddleware.middleware)
      .concat(baseApi.middleware),

  devTools: process.env.NODE_ENV !== 'production',
});

setupListeners(store.dispatch);
setupAuthListeners();

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
