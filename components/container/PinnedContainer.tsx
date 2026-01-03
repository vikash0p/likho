'use client';
import {  useGetAllPinnedNotesQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import React from 'react';
import NotesCard from '../utils/card/NotesCard';
import NotesLoading from '../utils/loading/NotesLoading';
import NotesError from '../utils/error/NotesError';
import NotesNotFound from '../utils/not-found/NotesNotFound';
import FavouriteNotesNotFound from '../utils/not-found/FavouriteNotesNotFound';

const PinnedContainer = () => {
  const { user } = useUser();
  const userId = user?.user._id as string;
  const {
    data: pinnedData,
    isLoading,
    isSuccess,
    isError,
  } = useGetAllPinnedNotesQuery(userId, {
    refetchOnMountOrArgChange: true,
  });

  const pinnedNotes = isSuccess && pinnedData ? pinnedData.data : [];

  if (isLoading) {
    return (
      <section className='grid grid-cols-1 gap-4 mt-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        <NotesLoading />
      </section>
    );
  }

  if (isError) {
    return <NotesError />;
  }
  if (isSuccess && pinnedNotes.length === 0) {
    return <FavouriteNotesNotFound />;
  }

  return (
    <div>
      <section className='grid grid-cols-1 gap-4 mt-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {pinnedNotes.map((note, index) => (
          <NotesCard key={note._id} index={index} note={note} />
        ))}
      </section>
    </div>
  );
};

export default PinnedContainer;
