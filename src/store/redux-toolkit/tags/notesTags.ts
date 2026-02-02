export const NOTES_TAG = 'Notes' as const;

export const notesListTag = (userId: string) => ({
  type: NOTES_TAG,
  id: `LIST-${userId}`,
});

export const noteTag = (noteId: string) => ({
  type: NOTES_TAG,
  id: noteId,
});

export const foldersTag = (userId: string) => ({
  type: NOTES_TAG,
  id: `FOLDERS-${userId}`,
});

export const favouritesTag = (userId: string) => ({
  type: NOTES_TAG,
  id: `FAV-${userId}`,
});

export const pinnedTag = (userId: string) => ({
  type: NOTES_TAG,
  id: `PIN-${userId}`,
});

export const searchTag = (userId: string) => ({
  type: NOTES_TAG,
  id: `SEARCH-${userId}`,
});
