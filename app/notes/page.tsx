'use client';
import NotesCard from '@/components/utils/card/NotesCard';
import NotesLoading from '@/components/utils/loading/NotesLoading';
import { useNotes } from '@/src/store/hooks/useNotes';
import NotesPagination from '@/components/notes/NotesPagination';
import { Suspense } from 'react';

const NotesPage = () => {
  const { isLoading, isSuccess, notes } = useNotes();

  return (
    <div className='pb-24 lg:py-5 ps-3'>
      <section className='grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-4 '>
        {isLoading && <NotesLoading />}
        {isSuccess && notes.map((note, index) => <NotesCard key={note._id} index={index} note={note} />)}
      </section>

      <section className='py-4'>
        <Suspense fallback={null}>
          <NotesPagination />
        </Suspense>
      </section>
    </div>
  );
};

export default NotesPage;
