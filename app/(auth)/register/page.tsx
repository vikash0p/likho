import RegisterForm from "@/components/utils/forms/RegisterForm";
import { Metadata } from "next";


export const metadata:Metadata = {
  title: 'Create Account | Likho',
  description: 'Create a Likho account to start writing private notes.',
};


const RegisterPage = () => {
  return (
    <div className='w-full h-[80vh]  flex items-center justify-center '>
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;
