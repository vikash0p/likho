'use client';

import { useGetNotesByUserIdQuery } from '../redux-toolkit/api/notesApi';
import { useNotesFilterStore } from '../zustand/useNotesFilterStore';
import type { IGetNotesArgs } from '@/src/types/notes.types';
import { useUser } from '@/src/store/redux-toolkit/hooks';
export const useNotes = () => {
  const { currentPage, selectedFolder } = useNotesFilterStore();
  const { user } = useUser();

  const sendData = {
    userId: user?.user._id ?? '',
    page: currentPage,
    folder: selectedFolder === '' || selectedFolder === 'All Notes' ? undefined : selectedFolder,
    limit: 20,
  };

  const { data, isLoading, isSuccess, isFetching, refetch, error, isError, } = useGetNotesByUserIdQuery(sendData as IGetNotesArgs, {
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
