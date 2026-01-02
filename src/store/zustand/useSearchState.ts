import { create } from 'zustand';

interface SearchState {
  search: string; // live input
  debouncedSearch: string; // used for API
  setSearch: (value: string) => void;
  clearSearch: () => void;
}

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
