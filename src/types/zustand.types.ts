<<<<<<< HEAD
=======

export interface ILoginState {
  email: string;
  password: string;
  secure: boolean;

  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setSecure: (secure: boolean) => void;
  reset: () => void;
}

>>>>>>> main
export interface IRegisterState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  securePassword: boolean;
  secureConfirm: boolean;

  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
  toggleSecurePassword: () => void;
  toggleSecureConfirm: () => void;
<<<<<<< HEAD

  reset: () => void;
}

export interface ILoginState {
  email: string;
  password: string;
  secure: boolean;

  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setSecure: (secure: boolean) => void;

  reset: () => void;
}

export interface IEditAccountState {
=======
  reset: () => void;
}

export interface EditAccountState {
>>>>>>> main
  name: string;
  currentPassword: string;
  password: string;
  confirmPassword: string;
<<<<<<< HEAD

=======
>>>>>>> main
  showCurrentPassword: boolean;
  showPassword: boolean;
  showConfirmPassword: boolean;

  setName: (value: string) => void;
  setCurrentPassword: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
<<<<<<< HEAD

  toggleCurrentPassword: () => void;
  togglePassword: () => void;
  toggleConfirmPassword: () => void;

  reset: () => void;
=======
  toggleCurrentPassword: () => void;
  togglePassword: () => void;
  toggleConfirmPassword: () => void;
  reset: () => void;
}


export interface CreateNoteState {
  title: string;
  content: string;
  folder?: string;
  isPinned: boolean;
  isFavourite: boolean;
  setField: <K extends keyof CreateNoteState>(key: K, value: CreateNoteState[K]) => void;
  reset: () => void;
}

export interface EditNameState {
  name: string;
  setName: (value: string) => void;
  reset: () => void;
}

export interface NoteEditorState {
  title: string;
  content: string;
  folder: string;
  isPinned: boolean;
  isFavourite: boolean;
  color: string;
  reminder: string | null;
  setField: <K extends keyof Omit<NoteEditorState, 'setField' | 'hydrate' | 'reset'>>(key: K, value: NoteEditorState[K]) => void;
  hydrate: (data: any) => void;
  reset: () => void;
}


export type NotesFilterState = {
  selectedFolder: string | null;
  currentPage: number;
  setFolder: (folder: string | null) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
};

export interface SearchState {
  search: string;
  debouncedSearch: string;
  setSearch: (value: string) => void;
  clearSearch: () => void;
>>>>>>> main
}