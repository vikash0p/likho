'use client';
import { memo } from 'react';
import { useGetAllPinnedNotesQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import NotesCard from './NotesCard';
import NotesError from './NotesError';
import NotesLoading from './NotesLoading';
import FavouriteNotesNotFound from './FavouriteNotesNotFound';
import NotesPageHeading from './NotesPageHeading';

const PinnedContainer = () => {
  const { userId } = useUser();
  const {
    data: pinnedData,
    isLoading,
    isSuccess,
    isError,
  } = useGetAllPinnedNotesQuery(userId, {
    refetchOnMountOrArgChange: true,
  });

  const pinnedNotes = isSuccess && pinnedData ? pinnedData.data : [];

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8'>
      <NotesPageHeading title='Pinned notes' description='Your go-to notes, always easy to find.' count={isSuccess ? pinnedNotes.length : undefined} />
      {isLoading ? (
        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          <NotesLoading />
        </section>
      ) : isError ? (
        <NotesError />
      ) : isSuccess && pinnedNotes.length === 0 ? (
        <FavouriteNotesNotFound collection='pinned' />
      ) : (
        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {pinnedNotes.map(note => (
            <NotesCard key={note._id} note={note} />
          ))}
        </section>
      )}
    </main>
  );
};

export default memo(PinnedContainer);
