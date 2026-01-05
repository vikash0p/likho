import { create } from 'zustand';

interface NoteEditorState {
  title: string;
  content: string;
  folder: string;
  isPinned: boolean;
  isFavourite: boolean;
  color: string;
  reminder: string | null;

  setField: <K extends keyof Omit<NoteEditorState, 'setField' | 'hydrate' | 'reset'>>(key: K, value: NoteEditorState[K]) => void;

  hydrate: (data: any) => void;
  reset: () => void;
}

export const useNoteEditorStore = create<NoteEditorState>(set => ({
  title: '',
  content: '',
  folder: '',
  isPinned: false,
  isFavourite: false,
  color: '#ffffff',
  reminder: null,

  setField: (key, value) => set({ [key]: value } as Partial<NoteEditorState>),

  hydrate: data =>
    set({
      title: data?.title ?? '',
      content: data?.content ?? '',
      folder: data?.folder ?? '',
      isPinned: Boolean(data?.isPinned),
      isFavourite: Boolean(data?.isFavourite),
      color: data?.color ?? '#ffffff',
      reminder: data?.reminder ?? null,
    }),

  reset: () =>
    set({
      title: '',
      content: '',
      folder: '',
      isPinned: false,
      isFavourite: false,
      color: '#ffffff',
      reminder: null,
    }),
}));
