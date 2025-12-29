import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type NotesFilterState = {
  selectedFolder: string | null;
  currentPage: number;

  setFolder: (folder: string | null) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
};

export const useNotesFilterStore = create<NotesFilterState>()(
  persist(
    set => ({
      selectedFolder: null,
      currentPage: 1,

      setFolder: folder =>
        set({
          selectedFolder: folder,
          currentPage: 1, // reset page when folder changes
        }),

      setPage: page =>
        set({
          currentPage: page,
        }),

      resetFilters: () =>
        set({
          selectedFolder: null,
          currentPage: 1,
        }),
    }),
    {
      name: 'notes-filter-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
