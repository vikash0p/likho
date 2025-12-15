import { create } from 'zustand';

interface EditNameState {
  name: string;
  setName: (value: string) => void;
  reset: () => void;
}

const initialState = {
  name: '',
};

export const useEditNameStore = create<EditNameState>(set => ({
  ...initialState,

  setName: value => set({ name: value }),
  reset: () => set(initialState),
}));
