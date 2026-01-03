'use client';
import { useGetNoteByIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useParams } from 'next/navigation';

const SingleContainer = () => {
  const { singleNotes } = useParams();
  const { data: noteSingleData } = useGetNoteByIdQuery(singleNotes as string);
  console.log('🚀 ~ SingleContainer.tsx:8 ~ noteSingleData:', noteSingleData);

  return <div>
    <pre>
      {JSON.stringify(noteSingleData, null, 2)}
    </pre>
  </div>;
};

export default SingleContainer;
