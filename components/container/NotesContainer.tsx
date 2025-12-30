/** biome-ignore-all assist/source/organizeImports: <ignore> */
'use client';
import NotesPagination from "../notes/NotesPagination";
import NotesCard from '../utils/card/NotesCard';
import NotesLoading from '../utils/loading/NotesLoading';
import { useNotes } from '@/src/store/hooks/useNotes';

const NotesContainer = () => {
  const { isLoading, isSuccess, notes, notesData } = useNotes();
  console.log('🚀 ~ NotesContainer.tsx:9 ~ notesData:', notesData);

  return (
    <div>
      <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-[94%] m-auto  '>
        {isLoading ? <NotesLoading /> : isSuccess && notes.map((note, index) => <NotesCard key={note._id} index={index} note={note} />)}
      </section>
      <section className='py-4'>
        <NotesPagination />
      </section>
    </div>
  );
};

export default NotesContainer;
