"use client";

import { create } from "zustand";
import type { ILoginState } from "@/src/types/zustand/loginState.types";

export const useLoginStore = create<ILoginState>((set) => ({
  email: "",
  password: "",
  secure: true,

  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  setSecure: (secure) => set({ secure }),
  reset: () => set({ email: "", password: "", secure: true }),
}));
