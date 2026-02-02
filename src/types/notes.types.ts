export interface IUser {
  _id: string;
  name: string;
  email: string;
}
<<<<<<< HEAD
=======

>>>>>>> main
export interface INote {
  _id: string;
  title: string;
  content: string;
  folder: string;
  isPinned: boolean;
  isFavourite: boolean;
  color: string;
  reminder?: string | null;
  userId?: IUser;
  createdAt: string;
  updatedAt: string;
}

export interface IMetaInfo {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface IPaginatedNotesResponse {
  success: boolean;
  meta: IMetaInfo;
  data: INote[];
}

export interface ISingleNoteResponse {
  message?: string;
  success: boolean;
  data: INote;
}

export interface ICreateNoteDto {
  title: string;
  content: string;
  folder?: string;
  color?: string;
  reminder?: string | null;
<<<<<<< HEAD
=======
  isPinned:boolean;
  isFavourite:boolean;
>>>>>>> main
}

export type IUpdateNoteDto = Partial<{
  title: string;
  content: string;
  folder: string;
  color: string;
  isPinned: boolean;
  isFavourite: boolean;
  reminder: string | null;
}>;

export interface IGetNotesArgs {
  userId: string;
  folder?: string;
  isPinned?: boolean;
  isFavourite?: boolean;
  page?: number;
  limit?: number;
}

export interface IUniqueFoldersResponse {
  success: boolean;
  data: string[];
}

export interface INotesListResponse {
  success: boolean;
  data: INote[];
  total?: number;
}

export interface ISearchNotesArgs {
  userId: string;
  keyword?: string;
  folder?: string;
  isPinned?: boolean;
  isFavourite?: boolean;
  page?: number;
  limit?: number;
}
