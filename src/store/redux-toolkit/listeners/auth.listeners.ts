import { isRejectedWithValue } from '@reduxjs/toolkit';
import { baseApi } from '../api/baseApi';
import { userApi } from '../api/userApi';
import { clearUser } from '../slices/userSlice';
import type { RootState } from '../store';
import { listenerMiddleware } from '../listenerMiddleware';

export function setupAuthListeners() {
  // ✅ LOGIN SUCCESS
  listenerMiddleware.startListening({
    matcher: userApi.endpoints.loginUser.matchFulfilled,
    effect: async (action, listenerApi) => {
      localStorage.setItem('accessToken', action.payload.token);
      console.log('User successfully logged in');

      listenerApi.dispatch(userApi.endpoints.getUserProfile.initiate());
    },
  });

  // 🚪 LOGOUT SUCCESS
  listenerMiddleware.startListening({
    matcher: userApi.endpoints.logoutUser.matchFulfilled,
    effect: async (_, listenerApi) => {
      localStorage.removeItem('accessToken');
      listenerApi.dispatch(baseApi.util.resetApiState());
      listenerApi.dispatch(clearUser());
      console.log('User successfully logged out');
    },
  });

  // ❌ GLOBAL 401 HANDLER (run once)
  listenerMiddleware.startListening({
    matcher: isRejectedWithValue,
    effect: async (action, listenerApi) => {
      const state = listenerApi.getState() as RootState;

      if ((action.payload as { status: number })?.status === 401 && state.user.isAuthenticated) {
        listenerApi.cancelActiveListeners();
        localStorage.removeItem('accessToken');
        listenerApi.dispatch(clearUser());
        listenerApi.dispatch(baseApi.util.resetApiState());
        console.log('User unauthorized. Logged out globally.');
      }
    },
  });
}
