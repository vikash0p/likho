'use client';
export const dynamic = 'force-dynamic';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { useLoginStore } from '@/src/store/zustand/useLoginStore';
import { validateLogin } from '@/src/utils/validators';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useLoginUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReusableLabelWithStar } from '@/components/reusable/ReusableLabelWithStar';

export function LoginForm() {
  const { email, password, secure, setEmail, setPassword, setSecure, reset } = useLoginStore();
  const { errors, valid } = validateLogin({ email, password });
  const { showToast } = useAppToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const callbackUrl = searchParams.get('callbackUrl') ?? '/';

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!valid) {
      showToast(errors[0], 'error');
      return;
    }

    try {
      const payload = {
        email,
        password,
      };

      const res = await loginUser(payload).unwrap();

      if (res.success) {
        showToast(res.message, 'success');
        reset();
        router.push(callbackUrl);
        router.refresh();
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
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to login to your account.</CardDescription>

        <CardAction>
          <Button variant='link'>
            <Link href='/register'>Register </Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} className='flex flex-col gap-6'>
          {/* Email */}
          <div className='grid gap-2'>
            <ReusableLabelWithStar htmlFor='email' label='Email' required />
            <Input
              id='email'
              type='email'
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder='Enter your email'
              autoComplete='email'
              autoCorrect='off'
              autoCapitalize='off'
              spellCheck='false'
            />
          </div>

          {/* Password */}
          <div className='grid gap-2 relative'>
            <div className='flex items-center'>
              <ReusableLabelWithStar htmlFor='password' label='Password' required />
              <a href='#' className='ml-auto inline-block text-sm underline-offset-4 hover:underline'>
                Forgot password?
              </a>
            </div>

            <div className='relative'>
              <Input
                id='password'
                autoComplete='new-password'
                autoCorrect='off'
                autoCapitalize='off'
                spellCheck='false'
                placeholder='Enter your password'
                type={secure ? 'password' : 'text'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className='focus:outline-none focus:border-0 focus:ring-0 focus:ring-offset-0'
              />

              {/* Eye Icon */}
              <button
                type='button'
                onClick={() => setSecure(!secure)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition'>
                {secure ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <Button type='submit' className='w-full'>
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </CardContent>

      <CardFooter />
    </Card>
  );
}
