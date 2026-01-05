import { SearchState } from "@/src/types/zustand.types";
import { create } from 'zustand';



let debounceTimer: ReturnType<typeof setTimeout>;

export const useSearchState = create<SearchState>(set => ({
  search: '',
  debouncedSearch: '',

  setSearch: value => {
    set({ search: value });

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      set({ debouncedSearch: value });
    }, 400); // ⏱ debounce delay
  },

  clearSearch: () => {
    clearTimeout(debounceTimer);
    set({ search: '', debouncedSearch: '' });
  },
}));
