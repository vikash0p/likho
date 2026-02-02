import { create } from 'zustand';
<<<<<<< HEAD
import type { IEditAccountState } from '@/src/types/zustand.types';
=======
import type { EditAccountState } from '@/src/types/zustand.types';
>>>>>>> main

const initialState = {
  name: '',
  currentPassword: '',
  password: '',
  confirmPassword: '',
  showCurrentPassword: false,
  showPassword: false,
  showConfirmPassword: false,
};

export const useEditAccountStore = create<IEditAccountState>(set => ({
  ...initialState,

  setName: value => set({ name: value }),
  setCurrentPassword: value => set({ currentPassword: value }),
  setPassword: value => set({ password: value }),
  setConfirmPassword: value => set({ confirmPassword: value }),
  toggleCurrentPassword: () => set(state => ({ showCurrentPassword: !state.showCurrentPassword })),
  togglePassword: () => set(state => ({ showPassword: !state.showPassword })),
  toggleConfirmPassword: () => set(state => ({ showConfirmPassword: !state.showConfirmPassword })),
  reset: () => set(initialState),
}));
