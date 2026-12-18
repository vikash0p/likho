import { create } from 'zustand';
import type { CreateNoteState } from '../../types/zustand.types';

const initialState = {
  title: '',
  content: '',
  folder: undefined,
  isPinned: false,
  isFavourite: false,
};

export const useCreateNotesStore = create<CreateNoteState>(set => ({
  ...initialState,

  setField: (key, value) => set(() =>
        ({
          [key]: value,
        } as Pick<CreateNoteState, typeof key>),
    ),


  reset: () => set(initialState),
}));
