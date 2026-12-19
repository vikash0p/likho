import { memo } from 'react';
import type { Metadata } from 'next';
import NotesContainer from '@/components/notes/NotesContainer';

export const metadata: Metadata = {
  title: 'Your Notes',
  description: 'Create, edit, and organize your notes securely.',
};

const NotesPage = () => {
  return <NotesContainer />;
};

export default memo(NotesPage);
