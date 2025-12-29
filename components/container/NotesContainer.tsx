/** biome-ignore-all assist/source/organizeImports: <ignore> */
'use client';
import { useGetNotesByUserIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import NotesCard from '../utils/card/NotesCard';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import NotesLoading from "../utils/loading/NotesLoading";

const NotesContainer = () => {
  const { currentPage, selectedFolder } = useNotesFilterStore();
  const { user } = useUser();

  const sendData = {
    userId: user?.user._id ?? '',
    page: currentPage,
    folder: selectedFolder === '' || selectedFolder === 'All Notes' ? undefined : (selectedFolder as string),
    limit: 20,
  };

  const { data, isLoading, isSuccess } = useGetNotesByUserIdQuery(sendData, { refetchOnMountOrArgChange: true });


  return (
    <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-[94%] min-h-screen m-auto  mt-6 '>
      {isLoading? <NotesLoading /> : isSuccess &&  data?.data.map((note, index) => (
        <NotesCard key={note._id} index={index} note={note} />
      ))}
    </section>
  );
};

export default NotesContainer;
