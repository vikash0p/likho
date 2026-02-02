import { combineSlices } from '@reduxjs/toolkit';
import { baseApi } from "./api/baseApi";
import userSlice from "./slices/userSlice";

export const rootReducer = combineSlices(userSlice, baseApi);

