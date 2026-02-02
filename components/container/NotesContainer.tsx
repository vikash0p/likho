/** biome-ignore-all assist/source/organizeImports: <ignore> */
'use client';

import NotesPagination from '../notes/NotesPagination';
import NotesCard from '../utils/card/NotesCard';
import NotesLoading from '../utils/loading/NotesLoading';
import NotesNotFound from '../utils/not-found/NotesNotFound';
import NotesError from '../utils/error/NotesError';
import { useNotes } from '@/src/store/hooks/useNotes';

const NotesContainer = () => {
  
  const { isLoading, isSuccess, isError, notes } = useNotes();

  if (isLoading ) {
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

export default NotesContainer;
