<<<<<<< HEAD
import { configureStore, combineSlices } from '@reduxjs/toolkit';
import { baseApi } from './api/baseApi';
import { setupListeners } from '@reduxjs/toolkit/query';
import userSlice from './slices/userSlice';
=======
import { configureStore,   } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from './api/baseApi';
import { rootReducer } from "./rootReducer";

>>>>>>> main


export const store = configureStore({
  reducer: rootReducer,
<<<<<<< HEAD
  middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false }).concat(baseApi.middleware),
=======
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(baseApi.middleware),

  devTools: process.env.NODE_ENV !== 'production',
>>>>>>> main
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
