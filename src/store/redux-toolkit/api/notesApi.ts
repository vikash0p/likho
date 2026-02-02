<<<<<<< HEAD
import { baseApi } from './baseApi';
import { FetchArgs } from '@reduxjs/toolkit/query';
import * as NoteTypes from '@/src/types/notes.types';

const buildQuery = (params: Record<string, string | number | boolean | undefined | null>): string => {
  const q = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (typeof value === 'boolean') {
      q.append(key, value ? 'true' : 'false');
    } else {
      q.append(key, String(value));
    }
  });
  const queryStr = q.toString();
  return queryStr ? `?${queryStr}` : '';
};

export const notesApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    // Create note
    createNote: builder.mutation<NoteTypes.ISingleNoteResponse, { userId: string; payload: NoteTypes.ICreateNoteDto }>({
=======
import type * as notesTypes from '@/src/types/notes.types';
import { baseApi } from './baseApi';
import { buildQuery } from '../utils/buildQuery';
import { favouritesTag, foldersTag, noteTag, notesListTag, searchTag, pinnedTag } from '../tags/notesTags';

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
>>>>>>> main
      query: ({ userId, payload }) => ({
        url: `/notes/${userId}`,
        method: 'POST',
        body: payload,
      }),
<<<<<<< HEAD
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes', id: `LIST-${arg.userId}` },
        { type: 'Notes', id: `FOLDERS-${arg.userId}` },
      ],
    }),

    getNotesByUserId: builder.query<NoteTypes.IPaginatedNotesResponse, NoteTypes.IGetNotesArgs>({
      query: ({ userId, folder, isPinned, isFavourite, page = 1, limit = 20 }) => {
        const qs = buildQuery({ folder, isPinned, isFavourite, page, limit });
        return {
          url: `/notes/user/${userId}${qs}`,
          method: 'GET',
        } as FetchArgs;
      },

      // 🔥 This guarantees each user gets their own separate cache
      serializeQueryArgs: ({ queryArgs }) => {
        return `notes-${queryArgs.userId}`;
      },

      providesTags: (result, error, arg) => {
        if (!result) return [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }];

        return [
          { type: 'Notes', id: `LIST-${arg.userId}` },
          ...result.data.map(n => ({
            type: 'Notes' as const,
            id: n._id,
          })),
        ];
      },
    }),

    // Fetch single note
    getNoteById: builder.query<NoteTypes.ISingleNoteResponse, string>({
=======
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
>>>>>>> main
      query: id => ({
        url: `/notes/${id}`,
        method: 'GET',
      }),
<<<<<<< HEAD
      providesTags: (result, error, id) => [{ type: 'Notes', id }],
    }),

    // Update note
    updateNote: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; payload: NoteTypes.IUpdateNoteDto }>({
=======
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
>>>>>>> main
      query: ({ id, payload }) => ({
        url: `/notes/${id}`,
        method: 'PUT',
        body: payload,
      }),
<<<<<<< HEAD
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes', id: arg.id },
        { type: 'Notes', id: 'LIST-UNKNOWN' },
      ],
=======
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId)] : [])],
>>>>>>> main
    }),

    deleteNote: builder.mutation<{ success: boolean; message: string }, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}`,
        method: 'DELETE',
      }),
<<<<<<< HEAD

      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    // Toggle Pin
    togglePin: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; userId?: string }>({
=======
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId)] : [])],
    }),

    togglePin: builder.mutation<notesTypes.ISingleNoteResponse, { id: string; userId?: string }>({
>>>>>>> main
      query: ({ id }) => ({
        url: `/notes/${id}/pin`,
        method: 'PATCH',
      }),
<<<<<<< HEAD
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    // Toggle Favourite
    toggleFavourite: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; userId?: string }>({
=======
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId), pinnedTag(userId)] : [])],
    }),

    toggleFavourite: builder.mutation<notesTypes.ISingleNoteResponse, { id: string; userId?: string }>({
>>>>>>> main
      query: ({ id }) => ({
        url: `/notes/${id}/favourite`,
        method: 'PATCH',
      }),
<<<<<<< HEAD
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    // Move to Folder
    moveToFolder: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; folder: string; userId?: string }>({
=======
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId), favouritesTag(userId)] : [])],
    }),

    moveToFolder: builder.mutation<notesTypes.ISingleNoteResponse, { id: string; folder: string; userId?: string }>({
>>>>>>> main
      query: ({ id, folder }) => ({
        url: `/notes/${id}/folder`,
        method: 'PATCH',
        body: { folder },
      }),
<<<<<<< HEAD
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    getAllFoldersByUserId: builder.query<NoteTypes.IUniqueFoldersResponse, string>({
=======
      invalidatesTags: (_, __, { id, userId }) => [noteTag(id), ...(userId ? [notesListTag(userId)] : [])],
    }),

    getAllFoldersByUserId: builder.query<notesTypes.IUniqueFoldersResponse, string>({
>>>>>>> main
      query: userId => ({
        url: `/notes/user/${userId}/folders`,
        method: 'GET',
      }),
<<<<<<< HEAD
      providesTags: (result, error, userId) => [{ type: 'Notes', id: `FOLDERS-${userId}` }],
    }),

    getAllFavouriteNotes: builder.query<NoteTypes.INotesListResponse, string>({
=======
      providesTags: (_, __, userId) => [foldersTag(userId)],
    }),

    getAllFavouriteNotes: builder.query<notesTypes.INotesListResponse, string>({
>>>>>>> main
      query: userId => ({
        url: `/notes/user/${userId}/favourites`,
        method: 'GET',
      }),
<<<<<<< HEAD
      providesTags: (result, error, userId) => [{ type: 'Notes', id: `FAV-${userId}` }],
    }),

    searchNotes: builder.query<NoteTypes.IPaginatedNotesResponse, NoteTypes.ISearchNotesArgs>({
      query: ({ userId, keyword, folder, isPinned, isFavourite, page = 1, limit = 20 }) => {
        const qs = buildQuery({ keyword, folder, isPinned, isFavourite, page, limit });
        return {
          url: `/notes/user/${userId}/search${qs}`,
          method: 'GET',
        };
      },
      providesTags: (result, error, arg) => [{ type: 'Notes', id: `SEARCH-${arg.userId}` }],
=======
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
>>>>>>> main
    }),
  }),
});

<<<<<<< HEAD
// Hooks
export const {
  useGetNotesByUserIdQuery,
  useGetNoteByIdQuery,
  useCreateNoteMutation,
  useUpdateNoteMutation,
  useDeleteNoteMutation,
  useTogglePinMutation,
  useToggleFavouriteMutation,
  useMoveToFolderMutation,
  useGetAllFoldersByUserIdQuery,
  useGetAllFavouriteNotesQuery,
  useSearchNotesQuery,
} = notesApi;

export default notesApi;
=======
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
>>>>>>> main
