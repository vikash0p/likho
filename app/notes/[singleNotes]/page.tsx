import SingleContainer from '@/components/container/SingleContainer';

type Props = {
  params: Promise<{ singleNotes: string }>;
};

const SingleNotes: React.FC<Props> = async ({ params }) => {
  return <SingleContainer />;
};

export default SingleNotes;
