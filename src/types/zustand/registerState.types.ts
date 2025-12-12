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
