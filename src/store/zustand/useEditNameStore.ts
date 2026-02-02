import { EditNameState } from "@/src/types/zustand.types";
import { create } from 'zustand';


const initialState = {
  name: '',
};

export const useEditNameStore = create<EditNameState>(set => ({
  ...initialState,

  setName: value => set({ name: value }),
  reset: () => set(initialState),
}));
