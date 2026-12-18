import type { Metadata } from "next";
import LoginForm from "@/components/utils/forms/LoginForm";


export const metadata:Metadata = {
  title: 'Login | Likho',
  description: 'Log in to access your private notes securely.',
};


const LoginPage = () => {
  return (
    <div className='w-full h-[80vh]  flex items-center justify-center '>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
