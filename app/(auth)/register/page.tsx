import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";


export const metadata:Metadata = {
  title: 'Create Account | Likho',
  description: 'Create a Likho account to start writing private notes.',
};


const RegisterPage = () => {
  return (
    <main className='flex min-h-[calc(100svh-5rem)] w-full items-center justify-center px-4 py-10 pb-24 sm:px-6 lg:pb-10'>
      <RegisterForm />
    </main>
  );
};

export default RegisterPage;
