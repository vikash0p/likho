'use client';

import { create } from 'zustand';
import type { ILoginState } from '@/src/types/zustand.types';

const initialState = {
  email: '',
  password: '',
  secure: true,
};

export const useLoginStore = create<ILoginState>(set => ({
  ...initialState,

  setEmail: email => set({ email }),
  setPassword: password => set({ password }),
  setSecure: secure => set({ secure }),
  reset: () => set(initialState),
}));
