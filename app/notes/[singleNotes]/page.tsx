import SingleContainer from '@/components/container/SingleContainer';

interface SingleNotesProps {
  params: Promise<{ singleNotes: string }>;
}

const SingleNotes: React.FC<SingleNotesProps> = async ({ params }) => {
  const { singleNotes } = await params;


  return (
    <div>
      <SingleContainer />
    </div>
  );
};

export default SingleNotes;
