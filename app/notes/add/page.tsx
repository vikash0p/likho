import type { Metadata } from 'next';
import { memo } from 'react';
import AddNotes from '@/components/notes/AddNotes';

export const metadata: Metadata = {
  title: 'Add Note | Likho',
  description: 'Create a new note quickly and securely.',
};

const AddNotesPage = () => {
  return <AddNotes />;
};

export default memo(AddNotesPage);
