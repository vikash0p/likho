'use client';

import { memo, useCallback } from 'react';

import { useNavigationHook } from '@/src/store/hooks';
import { useCreateNoteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { useCreateNotesStore } from '@/src/store/zustand/useCreateNotesStore';

import SingleFolderDropdown from './SingleFolderDropdown';
import NoteEditorUI from './NoteEditorUI';

const AddNotes = () => {
  const { userId } = useUser();
  const { replace } = useNavigationHook();

  const [createNote, { isLoading: isSaving }] = useCreateNoteMutation();

  const { title, content, folder, isPinned, isFavourite, setField } = useCreateNotesStore();

  const handleSave = useCallback(async () => {
    if (!userId || !title.trim() || !content.trim()) {
      return;
    }

    try {
      await createNote({
        userId,
        payload: {
          title: title.trim(),
          content,
          folder,
          isPinned,
          isFavourite,
        },
      }).unwrap();

      replace('/notes');
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  }, [userId, title, content, folder, isPinned, isFavourite, createNote, replace]);

  return (
    <NoteEditorUI
      title={title}
      content={content}
      isPinned={isPinned}
      isFavourite={isFavourite}
      isSaving={isSaving}
      isSaveDisabled={!userId || !title.trim() || !content.trim()}
      folderControl={<SingleFolderDropdown />}
      titlePlaceholder='Add a title...'
      saveLabel='Create note'
      onTitleChange={value => setField('title', value)}
      onContentChange={value => setField('content', value)}
      onTogglePinned={() => setField('isPinned', !isPinned)}
      onToggleFavourite={() => setField('isFavourite', !isFavourite)}
      onSave={handleSave}
    />
  );
};

export default memo(AddNotes);
