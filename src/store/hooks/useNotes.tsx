'use client';

import { useUser } from '@/src/store/redux-toolkit/hooks';
import type { IGetNotesArgs } from '@/src/types/notes.types';
import { useGetNotesByUserIdQuery } from '../redux-toolkit/api/notesApi';
import { useNotesFilterStore } from '../zustand/useNotesFilterStore';
export const useNotes = () => {
  const { currentPage, selectedFolder } = useNotesFilterStore();
  const { userId } = useUser();

  const sendData = {
    userId,
    page: currentPage,
    folder: selectedFolder === '' || selectedFolder === 'All Notes' ? undefined : selectedFolder,
    limit: 20,
  };

  const { data, isLoading, isSuccess, isFetching, refetch, error, isError } = useGetNotesByUserIdQuery(sendData as IGetNotesArgs, {
    refetchOnMountOrArgChange: true,
  });

  return {
    notesData: data,
    notes: data?.data || [],
    notesBottomData: data?.meta,
    isLoading,
    isSuccess,
    isFetching,
    refetch,
    error,
    isError,
  };
};
