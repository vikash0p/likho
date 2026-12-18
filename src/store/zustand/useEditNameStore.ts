import { create } from 'zustand';
import type { EditNameState } from "@/src/types/zustand.types";


const initialState = {
  name: '',
};

export const useEditNameStore = create<EditNameState>(set => ({
  ...initialState,

  setName: value => set({ name: value }),
  reset: () => set(initialState),
}));
