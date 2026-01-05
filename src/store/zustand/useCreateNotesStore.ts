import { create } from 'zustand';



export interface CreateNoteState {
  title: string;
  content: string;
  folder?: string;
  isPinned: boolean;
  isFavourite: boolean;
  setField: <K extends keyof CreateNoteState>(key: K, value: CreateNoteState[K]) => void;
  reset: () => void;
}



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
