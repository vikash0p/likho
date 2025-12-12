"use client";
import { create } from "zustand";
import type { IRegisterState } from "@/src/types/zustand/registerState.types";

export const useRegisterStore = create<IRegisterState>((set) => ({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  securePassword: true,
  secureConfirm: true,

  setName: (value) => set({ name: value }),
  setEmail: (value) => set({ email: value }),
  setPassword: (value) => set({ password: value }),
  setConfirmPassword: (value) => set({ confirmPassword: value }),

  toggleSecurePassword: () =>
    set((state) => ({ securePassword: !state.securePassword })),

  toggleSecureConfirm: () =>
    set((state) => ({ secureConfirm: !state.secureConfirm })),

  reset: () =>
    set({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      securePassword: true,
      secureConfirm: true,
    }),
}));
