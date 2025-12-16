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
      query: ({ userId, payload }) => ({
        url: `/notes/${userId}`,
        method: 'POST',
        body: payload,
      }),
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
      query: id => ({
        url: `/notes/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Notes', id }],
    }),

    // Update note
    updateNote: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; payload: NoteTypes.IUpdateNoteDto }>({
      query: ({ id, payload }) => ({
        url: `/notes/${id}`,
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes', id: arg.id },
        { type: 'Notes', id: 'LIST-UNKNOWN' },
      ],
    }),

    deleteNote: builder.mutation<{ success: boolean; message: string }, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}`,
        method: 'DELETE',
      }),

      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    // Toggle Pin
    togglePin: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}/pin`,
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    // Toggle Favourite
    toggleFavourite: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; userId?: string }>({
      query: ({ id }) => ({
        url: `/notes/${id}/favourite`,
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    // Move to Folder
    moveToFolder: builder.mutation<NoteTypes.ISingleNoteResponse, { id: string; folder: string; userId?: string }>({
      query: ({ id, folder }) => ({
        url: `/notes/${id}/folder`,
        method: 'PATCH',
        body: { folder },
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Notes' as const, id: arg.id },
        ...(arg.userId ? [{ type: 'Notes' as const, id: `LIST-${arg.userId}` }] : []),
      ],
    }),

    getAllFoldersByUserId: builder.query<NoteTypes.IUniqueFoldersResponse, string>({
      query: userId => ({
        url: `/notes/user/${userId}/folders`,
        method: 'GET',
      }),
      providesTags: (result, error, userId) => [{ type: 'Notes', id: `FOLDERS-${userId}` }],
    }),

    getAllFavouriteNotes: builder.query<NoteTypes.INotesListResponse, string>({
      query: userId => ({
        url: `/notes/user/${userId}/favourites`,
        method: 'GET',
      }),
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
    }),
  }),
});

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
