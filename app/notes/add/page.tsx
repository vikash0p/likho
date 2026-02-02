import AddContainer from '@/components/container/AddContainer';
import { Metadata } from "next";

export const metadata:Metadata = {
  title: 'Add Note | Likho',
  description: 'Create a new note quickly and securely.',
};


const AddNotes = () => {
  return <AddContainer />;
};

export default AddNotes;
