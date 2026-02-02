<<<<<<< HEAD
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IGetUserProfileResponse, IUserState } from '@/src/types/user.types';
import { resetApiState } from "../api/baseApi";
=======
import  { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IGetUserProfileResponse, IUserState } from '@/src/types/user.types';
>>>>>>> main

const initialState: IUserState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: {
      reducer: (state, action: PayloadAction<IGetUserProfileResponse | null>) => {
        state.user = action.payload;
        state.isAuthenticated = !!action.payload;
        state.error = null;
      },
      prepare: (user: IGetUserProfileResponse | null) => ({
        payload: user,
      }),
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>  ) => {
      state.error = action.payload;
    },
    clearUser: state => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
<<<<<<< HEAD
  extraReducers: builder => {
    // Listen for the resetApiState action
    builder.addCase(resetApiState, () => {
      // This will clear all RTK Query cache
      return initialState;
    });
  },
=======
>>>>>>> main
});

export const { setUser, setLoading, setError, clearUser } = userSlice.actions;
export default userSlice;
