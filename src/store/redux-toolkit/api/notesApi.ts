import type * as notesTypes from '@/src/types/notes.types';
import { favouritesTag, foldersTag, notesListTag, noteTag, pinnedTag, searchTag } from '../tags/notesTags';
import { buildQuery } from '../utils/buildQuery';
import { baseApi } from './baseApi';

export const notesApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: builder => ({
    createNote: builder.mutation<
      notesTypes.ISingleNoteResponse,
      {
        userId: string;
        payload: notesTypes.ICreateNoteDto;
      }
    >({
      query: ({ userId, payload }) => ({
        url: `/notes/${userId}`,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: (_, __, { userId }) => [notesListTag(userId), foldersTag(userId)],
    }),

    getNotesByUserId: builder.query<notesTypes.IPaginatedNotesResponse, notesTypes.IGetNotesArgs>({
      query: ({ userId, folder, isPinned, isFavourite, page = 1, limit = 20 }) => ({
        url: `/notes/user/${userId}${buildQuery({ folder, isPinned, isFavourite, page, limit })}`,
        method: 'GET',
      }),

      serializeQueryArgs: ({ queryArgs }) => queryArgs.userId,

      providesTags: (result, _, { userId }) => (result ? [notesListTag(userId), ...result.data.map(note => noteTag(note._id))] : [notesListTag(userId)]),
    }),

    getNoteById: builder.query<notesTypes.ISingleNoteResponse, string>({
      query: id => ({
        url: `/notes/${id}`,
        method: 'GET',
      }),
      providesTags: (_, __, id) => [noteTag(id)],
    }),

    updateNote: builder.mutation<
      notesTypes.ISingleNoteResponse,
      {
        id: string;
        payload: notesTypes.IUpdateNoteDto;
        userId?: string;
      }
    >({
      query: ({ id, payload }) => ({
        url: `/notes/${id}`,
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId)] : [])],
    }),

    deleteNote: builder.mutation<{ success: boolean; message: string }, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId)] : [])],
    }),

    togglePin: builder.mutation<notesTypes.ISingleNoteResponse, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}/pin`,
        method: 'PATCH',
      }),
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId), pinnedTag(userId)] : [])],
    }),

    toggleFavourite: builder.mutation<notesTypes.ISingleNoteResponse, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}/favourite`,
        method: 'PATCH',
      }),
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId), favouritesTag(userId)] : [])],
    }),

    moveToFolder: builder.mutation<notesTypes.ISingleNoteResponse, { id: string; folder: string; userId?: string }>({
      query: ({ id, folder }) => ({
        url: `/notes/${id}/folder`,
        method: 'PATCH',
        body: { folder },
      }),
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId)] : [])],
    }),

    getAllFoldersByUserId: builder.query<notesTypes.IUniqueFoldersResponse, string>({
      query: userId => ({
        url: `/notes/user/${userId}/folders`,
        method: 'GET',
      }),
      providesTags: (_, __, userId) => [foldersTag(userId)],
    }),

    getAllFavouriteNotes: builder.query<notesTypes.INotesListResponse, string>({
      query: userId => ({
        url: `/notes/user/${userId}/favourites`,
        method: 'GET',
      }),
      providesTags: (_, __, userId) => [favouritesTag(userId)],
    }),

    getAllPinnedNotes: builder.query<notesTypes.INotesListResponse, string>({
      query: userId => ({
        url: `/notes/user/${userId}/pinned`,
        method: 'GET',
      }),
      providesTags: (_, __, userId) => [pinnedTag(userId)],
    }),

    searchNotes: builder.query<notesTypes.IPaginatedNotesResponse, notesTypes.ISearchNotesArgs>({
      query: ({ userId, keyword, folder, isPinned, isFavourite, page = 1, limit = 20 }) => ({
        url: `/notes/user/${userId}/search${buildQuery({
          keyword,
          folder,
          isPinned,
          isFavourite,
          page,
          limit,
        })}`,
        method: 'GET',
      }),
      providesTags: (_, __, { userId }) => [searchTag(userId)],
    }),
  }),
});

export const {
  useCreateNoteMutation,
  useDeleteNoteMutation,
  useGetAllFavouriteNotesQuery,
  useGetAllPinnedNotesQuery,
  useGetAllFoldersByUserIdQuery,
  useGetNoteByIdQuery,
  useGetNotesByUserIdQuery,
  useMoveToFolderMutation,
  useSearchNotesQuery,
  useToggleFavouriteMutation,
  useTogglePinMutation,
  useUpdateNoteMutation,
} = notesApi;
