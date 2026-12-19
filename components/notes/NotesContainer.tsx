'use client';
import { memo } from 'react';

import NotesPagination from './NotesPagination';
import NotesCard from './NotesCard';
import NotesLoading from './NotesLoading';
import NotesNotFound from './NotesNotFound';
import NotesError from './NotesError';
import { useNotes } from '@/src/store/hooks/useNotes';

const NotesContainer = () => {
  const { isLoading, isSuccess, isError, notes } = useNotes();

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
  if (isSuccess && notes.length === 0) {
    return <NotesNotFound />;
  }

  return (
    <div className='mb-5 space-y-6'>
      <section className='grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {notes.map((note, index) => (
          <NotesCard key={note._id} index={index} note={note} />
        ))}
      </section>

      <NotesPagination />
    </div>
  );
};

export default memo(NotesContainer);
