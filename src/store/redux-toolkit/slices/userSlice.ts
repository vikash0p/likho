import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  IGetUserProfileResponse,
  IUserState,
} from "@/src/types/redux-toolkit/user.types";

const initialState: IUserState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: {
      reducer: (
        state,
        action: PayloadAction<IGetUserProfileResponse | null>,
      ) => {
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
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  selectors: {
    getUser: (state) => state.user?.user,
    getLoading: (state) => state.isLoading,
    getError: (state) => state.error,
    isAuthenticated: (state) => state.isAuthenticated,

    getUserCombined: (state) => ({
      user: state.user?.user,
      loading: state.isLoading,
      error: state.error,
      auth: state.isAuthenticated,
    }),
  },
});

export const { setUser, setLoading, setError, clearUser } = userSlice.actions;
export const {
  getUser,
  getLoading,
  getError,
  isAuthenticated,
  getUserCombined,
} = userSlice.selectors;

export default userSlice;
