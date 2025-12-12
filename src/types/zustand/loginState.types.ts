export interface ILoginState {
  email: string;
  password: string;
  secure: boolean;

  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setSecure: (secure: boolean) => void;

  reset: () => void;
}
