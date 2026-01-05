'use client';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Eye, EyeOff } from '@/src/assets/icons';
import { validateRegister, getErrorMessage } from '@/src/utils';
import { useAppToast, useNavigationHook } from '@/src/store/hooks';
import { useRegisterUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { ReusableLabelWithStar } from '@/components/reusable/ReusableLabelWithStar';
import { useRegisterStore } from '@/src/store/zustand/useRegisterStore';
import { useUser } from "@/src/store/redux-toolkit/hooks";
import UserExistCard from "../card/UserExistCard";
const RegisterForm = () => {

  const { router } = useNavigationHook();
  const [registerUser, { isLoading, data }] = useRegisterUserMutation();

  const {isAuthenticated}=useUser();




  const {
    name,
    email,
    password,
    confirmPassword,
    securePassword,
    secureConfirm,
    setName,
    setEmail,
    setPassword,
    setConfirmPassword,
    toggleSecurePassword,
    toggleSecureConfirm,
    reset,
  } = useRegisterStore();

  const { showToast } = useAppToast();
  const { valid, errors } = validateRegister({
    name,
    email,
    password,
    confirmPassword,
  });

    if (isAuthenticated) return <UserExistCard />;


  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      showToast(errors[0], 'error');
      return;
    }
    try {
      const payload = { name, email, password, confirmPassword };

      const res = await registerUser(payload).unwrap();

      if (res.success) {
        showToast(res.message, 'success');
        reset();
        router.replace('/login');
      } else {
        showToast(res.message, 'error');
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  };

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <CardTitle>Create an Account</CardTitle>
        <CardDescription>Register to get started with your new account.</CardDescription>

        <CardAction>
          <Button variant='link'>
            <Link href='/login'>Login</Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} className='flex flex-col gap-6'>
          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Name' htmlFor='name' required />
            <Input id='name' value={name} onChange={e => setName(e.target.value)} placeholder='Your full name' autoComplete='name' />
          </div>
          ={' '}
          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Email' htmlFor='email' required />
            <Input id='email' type='email' value={email} onChange={e => setEmail(e.target.value)} placeholder='Enter your email' autoComplete='email' />
          </div>
          <div className='relative grid gap-2'>
            <ReusableLabelWithStar label='Password' htmlFor='password' required />

            <div className='relative'>
              <Input
                id='password'
                type={securePassword ? 'password' : 'text'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder='Enter your password'
                autoComplete='new-password'
              />
              <button type='button' onClick={toggleSecurePassword} className='absolute -translate-y-1/2 right-3 top-1/2 text-muted-foreground'>
                {securePassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <div className='relative grid gap-2'>
            <ReusableLabelWithStar label='Confirm Password' htmlFor='confirmPassword' required />
            <div className='relative'>
              <Input
                id='confirmPassword'
                type={secureConfirm ? 'password' : 'text'}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder='Confirm your password'
                autoComplete='off'
                onPaste={e => {
                  e.preventDefault();
                  showToast('Pasting is not allowed in confirm password field', 'warning');
                }}
                onCut={e => {
                  e.preventDefault();
                  showToast('Cut operation is not allowed in confirm password field', 'warning');
                }}
              />
              <button type='button' onClick={toggleSecureConfirm} className='absolute -translate-y-1/2 right-3 top-1/2 text-muted-foreground'>
                {secureConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className='text-xs text-muted-foreground'>Please type your password (pasting and cutting are disabled)</p>
          </div>
          <Button type='submit' className='w-full cursor-pointer ' disabled={isLoading}>
            {isLoading ? 'Register...' : 'Register'}
          </Button>
        </form>
      </CardContent>

      <CardFooter />
    </Card>
  );
};

export default RegisterForm;
