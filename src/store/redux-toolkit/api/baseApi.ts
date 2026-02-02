<<<<<<< HEAD
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { clearUser } from '../slices/userSlice';

/* Base URL */
const baseUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`;
=======
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`;
>>>>>>> main

/* Raw Base Query */
const rawBaseQuery = fetchBaseQuery({
  baseUrl,
  credentials: 'include',
<<<<<<< HEAD
  mode: 'cors',
  prepareHeaders: headers => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
    }
    return headers;
  },
});

/* Duplicate Request Cancel Map */
const abortControllers = new Map<string, AbortController>();

const getRequestKey = (args: string | FetchArgs) => {
  if (typeof args === 'string') return args;
  return `${args.method ?? 'GET'}-${args.url}`;
};

/* Enhanced Base Query */
export const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  const requestKey = getRequestKey(args);

  // 🔥 Cancel previous duplicate request
  if (abortControllers.has(requestKey)) {
    abortControllers.get(requestKey)?.abort();
  }

  const controller = new AbortController();
  abortControllers.set(requestKey, controller);

  const result = await rawBaseQuery(
    typeof args === 'string' ? { url: args, signal: controller.signal } : { ...args, signal: controller.signal },
    api,
    extraOptions,
  );

  abortControllers.delete(requestKey);

  /* 401 Auto Logout */
  if (result.error?.status === 401) {
    api.dispatch(clearUser());

    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  /* Dev Logger */
  if (process.env.NODE_ENV === 'development' && result.error) {
    console.error('[RTK-API-ERROR]', {
      endpoint: api.endpoint,
      args,
      error: result.error,
    });
  }

  return result;
};

/* API */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['User', 'Notes'],
  endpoints: () => ({}),
  onSchemaFailure: (error, info) => {
    console.error('[RTK-API schema failure]', error, info);
  },
});

// Export utility to reset API state (clear cache)
export const resetApiState = baseApi.util.resetApiState;
=======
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
>>>>>>> main



export type BaseApi = typeof baseApi;
export default baseApi;
