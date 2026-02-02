<<<<<<< HEAD
import { baseApi,  } from './baseApi';
=======
import { baseApi } from './baseApi';
>>>>>>> main
import type * as UserTypes from '@/src/types/user.types';

export const userApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    registerUser: builder.mutation<UserTypes.IRegisterResponse, UserTypes.IRegisterRequest>({
      query: body => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    loginUser: builder.mutation<UserTypes.ILoginResponse, UserTypes.ILoginRequest>({
      query: body => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    getUserProfile: builder.query<UserTypes.IGetUserProfileResponse, void>({
      query: () => ({
        url: '/auth/user',
        method: 'GET',
      }),
      providesTags: ['User'],
      keepUnusedDataFor: 60,
    }),

    logoutUser: builder.mutation<UserTypes.ILogoutResponse, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),

    updateUser: builder.mutation<UserTypes.IUpdateUserResponse, UserTypes.IUpdateUserRequest>({
      query: body => ({
        url: '/auth/update',
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    deleteUser: builder.mutation<UserTypes.IDeleteUserResponse, { password: string }>({
      query: body => ({
        url: '/auth/delete',
        method: 'DELETE',
        body, // 🔥 password yahin jayega
      }),
      invalidatesTags: ['User', 'Notes'],
    }),



  }),

  overrideExisting: false,
});

export const { useRegisterUserMutation, useLoginUserMutation, useLogoutUserMutation, useGetUserProfileQuery, useUpdateUserMutation, useDeleteUserMutation } =
  userApi;
