'use client';

import { memo, useCallback, useEffect } from 'react';
import { useParams } from 'next/navigation';

import { useNavigationHook } from '@/src/store/hooks';
import { useGetNoteByIdQuery, useUpdateNoteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useNoteEditorStore } from '@/src/store/zustand/useNoteEditorStore';

import SingleFolderDropdown from './SingleFolderDropdown';
import NoteEditorUI from './NoteEditorUI';

const SingleNotes = () => {
  const { singleNotes } = useParams<{ singleNotes: string }>();

  const { replace } = useNavigationHook();

  const { data } = useGetNoteByIdQuery(singleNotes);

  const [updateNote, { isLoading: isSaving }] = useUpdateNoteMutation();

  const { title, content, folder, isPinned, isFavourite, color, reminder, setField, hydrate } = useNoteEditorStore();

  useEffect(() => {
    if (data?.data) {
      hydrate(data.data);
    }
  }, [data?.data, hydrate]);

  const handleSave = useCallback(async () => {
    const note = data?.data;
    const userId = note?.userId?._id;

    if (!note || !userId) {
      return;
    }

    try {
      await updateNote({
        id: singleNotes,
        userId,
        payload: {
          title,
          content,
          folder,
          isPinned,
          isFavourite,
          color,
          reminder,
        },
      }).unwrap();

      replace('/notes');
    } catch (error) {
      console.error('Failed to update note:', error);
    }
  }, [data?.data, singleNotes, title, content, folder, isPinned, isFavourite, color, reminder, updateNote, replace]);

  if (!data?.data) {
    return <div className='rounded-xl border p-8 text-center text-sm text-muted-foreground'>Loading note...</div>;
  }

  return (
    <NoteEditorUI
      title={title}
      content={content}
      isPinned={isPinned}
      isFavourite={isFavourite}
      isSaving={isSaving}
      isSaveDisabled={!data?.data?.userId?._id}
      folderControl={<SingleFolderDropdown />}
      titlePlaceholder='Untitled note'
      saveLabel='Save note'
      onTitleChange={value => setField('title', value)}
      onContentChange={value => setField('content', value)}
      onTogglePinned={() => setField('isPinned', !isPinned)}
      onToggleFavourite={() => setField('isFavourite', !isFavourite)}
      onSave={handleSave}
    />
  );
};

export default memo(SingleNotes);
