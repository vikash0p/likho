import { LoginForm } from '@/components/utils/forms/LoginForm';
import React, { Suspense } from 'react';

const Login = () => {
  return (
    <div className='w-full h-[80vh]  flex items-center justify-center '>
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </div>
  );
};

export default Login;
