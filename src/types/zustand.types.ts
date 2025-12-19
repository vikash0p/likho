export interface ILoginState {
  email: string;
  password: string;
  secure: boolean;

  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setSecure: (secure: boolean) => void;

  reset: () => void;
}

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

  reset: () => void;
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
