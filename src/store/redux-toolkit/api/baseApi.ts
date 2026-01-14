import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`;

const baseQuery = fetchBaseQuery({
  baseUrl,
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQuery as BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>,
  tagTypes: ['User', 'Notes'],
  endpoints: () => ({}),
});

export const resetState= baseApi.util.resetApiState;



export type BaseApi = typeof baseApi;
