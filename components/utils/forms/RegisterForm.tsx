'use client';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { useRegisterStore } from '@/src/store/zustand/useRegisterStore';
import { validateRegister } from '@/src/utils/validators';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useRegisterUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useRouter } from 'next/navigation';
import { ReusableLabelWithStar } from "@/components/reusable/ReusableLabelWithStar";

export function RegisterForm() {
  const router = useRouter();
  const [registerUser, { isLoading, data }] = useRegisterUserMutation();
  console.log('🚀 ~ RegisterForm.tsx:18 ~ data:', data);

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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!valid) {
      showToast(errors[0], 'error');
      return;
    }

    try {
      const payload = {
        name,
        email,
        password,
        confirmPassword,
      };

      const res = await registerUser(payload).unwrap();
      console.log('🚀 ~ RegisterForm.tsx:61 ~ res:', res);

      if (res.success) {
        showToast(res.message, 'success');
        reset();
        router.replace('/login');
      } else {
        showToast(res.message, 'error');
      }
    } catch (error) {
      const err = error as { data?: { message?: string }; message?: string };
      console.log('🚀 ~ RegisterForm.tsx:73 ~ err:', err);
      const errMessage = err?.data?.message || err?.message || 'Something went wrong. Please try again.';
      console.log('🚀 ~ RegisterForm.tsx:74 ~ errMessage:', errMessage);
      showToast(errMessage, 'error');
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
          {/* Name */}
          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Name' htmlFor='name' required />
            <Input id='name' value={name} onChange={e => setName(e.target.value)} placeholder='Your full name' autoComplete='name' />
          </div>

          {/* Email */}
          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Email' htmlFor='email' required />
            <Input id='email' type='email' value={email} onChange={e => setEmail(e.target.value)} placeholder='Enter your email' autoComplete='email' />
          </div>

          {/* Password */}
          <div className='grid gap-2 relative'>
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
              <button type='button' onClick={toggleSecurePassword} className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground'>
                {securePassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className='grid gap-2 relative'>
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
              <button type='button' onClick={toggleSecureConfirm} className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground'>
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
}
