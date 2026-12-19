'use client';

import { memo } from 'react';
import { useGetAllFavouriteNotesQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import NotesCard from './NotesCard';
import NotesError from './NotesError';
import NotesLoading from './NotesLoading';
import FavouriteNotesNotFound from './FavouriteNotesNotFound';
import NotesPageHeading from './NotesPageHeading';

const FavouriteContainer = () => {
  const { userId } = useUser();
  const {
    data: favouriteData,
    isLoading,
    isSuccess,
    isError,
  } = useGetAllFavouriteNotesQuery(userId, {
    refetchOnMountOrArgChange: true,
  });

  const favouriteNotes = isSuccess && favouriteData ? favouriteData.data : [];

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8'>
      <NotesPageHeading title='Favorites' description='Keep your most important notes close at hand.' count={isSuccess ? favouriteNotes.length : undefined} />
      {isLoading ? (
        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          <NotesLoading />
        </section>
      ) : isError ? (
        <NotesError />
      ) : isSuccess && favouriteNotes.length === 0 ? (
        <FavouriteNotesNotFound />
      ) : (
        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {favouriteNotes.map(note => (
            <NotesCard key={note._id} note={note} />
          ))}
        </section>
      )}
    </main>
  );
};

export default memo(FavouriteContainer);
