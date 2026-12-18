import { create } from 'zustand';
import type { NoteEditorState } from "@/src/types/zustand.types";



const initialState = {
  title: '',
  content: '',
  folder: '',
  isPinned: false,
  isFavourite: false,
  color: '#ffffff',
  reminder: null,
};

export const useNoteEditorStore = create<NoteEditorState>(set => ({
  ...initialState,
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

  reset: () => set(initialState),
}));
