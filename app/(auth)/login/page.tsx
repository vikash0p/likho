import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";


export const metadata:Metadata = {
  title: 'Login | Likho',
  description: 'Log in to access your private notes securely.',
};


const LoginPage = () => {
  return (
    <main className='flex min-h-[calc(100svh-5rem)] w-full items-center justify-center px-4 py-10 pb-24 sm:px-6 lg:pb-10'>
      <LoginForm />
    </main>
  );
};

export default LoginPage;
