'use client';
import { memo } from 'react';

import NotesPagination from './NotesPagination';
import NotesCard from './NotesCard';
import NotesLoading from './NotesLoading';
import NotesNotFound from './NotesNotFound';
import NotesError from './NotesError';
import { useNotes } from '@/src/store/hooks/useNotes';
import NotesPageHeading from './NotesPageHeading';

const NotesContainer = () => {
  const { isLoading, isSuccess, isError, notes, notesBottomData } = useNotes();

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8'>
      <NotesPageHeading title='Your notes' description='A calm space for everything on your mind.' count={isSuccess ? notesBottomData?.total : undefined} />
      {isLoading ? (
        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          <NotesLoading />
        </section>
      ) : isError ? (
        <NotesError />
      ) : isSuccess && notes.length === 0 ? (
        <NotesNotFound />
      ) : (
        <div className='space-y-7'>
          <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
            {notes.map(note => (
              <NotesCard key={note._id} note={note} />
            ))}
          </section>
          <NotesPagination />
        </div>
      )}
    </main>
  );
};

export default memo(NotesContainer);
