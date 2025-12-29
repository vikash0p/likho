'use client';
import { useGetNotesByUserIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import HomeFolderTopBar from '../home/HomeFolderTopBar';
import NotesNotFound from '../utils/not-found/NotesNotFound';
import NotesLoading from '../utils/loading/NotesLoading';
import NotesCard from '../utils/card/NotesCard';
import type { INote } from '../../src/types/notes.types';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import NotesError from '../utils/error/NotesError';

const HomeContainer = () => {
  const { currentPage, selectedFolder } = useNotesFilterStore();
  const { user } = useUser();

  const sendData = {
    userId: user?.user._id ?? '',
    page: currentPage,
    folder: selectedFolder === '' || selectedFolder === 'All Notes' ? undefined : (selectedFolder as string),
    limit: 20,
  };

  const { data, isLoading, isError, isSuccess, error, refetch } = useGetNotesByUserIdQuery(sendData, { refetchOnMountOrArgChange: true });

  const hasNotes = isSuccess && (data?.data?.length ?? 0) > 0;
  const isEmpty = isSuccess && (data?.data?.length ?? 0) === 0;

  const handleRetry = async () => {
    await refetch();
  };

  if (isError) {
    return <NotesError error={error} retryAction={handleRetry} />;
  }

  if (isEmpty) {
    return <NotesNotFound />;
  }

  return (
    <div className='w-[90%] m-auto min-h-screen flex flex-col gap-4 py-6'>
      <section className='w-full'>
        <HomeFolderTopBar userId={user?.user._id ?? ''} />

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
          {isLoading ? <NotesLoading /> : hasNotes && data?.data.map((note: INote, index: number) => <NotesCard key={note._id} index={index} note={note} />)}
        </div>
      </section>
    </div>
  );
};

export default HomeContainer;
