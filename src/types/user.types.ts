export interface IRegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

// 🧩 Response Types
export interface IUser {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface IRegisterResponse {
  success: boolean;
  message: string;
}

export interface ILoginResponse {
  success: boolean;
  message: string;
  user: IUser;
  token: string;
}

export interface ILogoutResponse {
  success: boolean;
  message: string;
}

export interface IGetUserProfileResponse {
  success: boolean;
  user: IUser;
}

export interface IUserState {
  user: IGetUserProfileResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}



/* ---------- Update User ---------- */
export interface IUpdateUserRequest {
  name?: string;
  currentPassword?: string;
  password?: string;
  confirmPassword?: string;
}

export interface IUpdateUserResponse {
  success: boolean;
  message: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  token: string;
}

/* ---------- Delete User ---------- */
export interface IDeleteUserResponse {
  success: boolean;
  message: string;
}

export interface EditAccountState {
  name: string;
  currentPassword: string;
  password: string;
  confirmPassword: string;

  showCurrentPassword: boolean;
  showPassword: boolean;
  showConfirmPassword: boolean;

  setName: (value: string) => void;
  setCurrentPassword: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;

  toggleCurrentPassword: () => void;
  togglePassword: () => void;
  toggleConfirmPassword: () => void;

  reset: () => void;
}
