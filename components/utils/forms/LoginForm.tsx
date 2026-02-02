'use client';
<<<<<<< HEAD
export const dynamic = 'force-dynamic';
=======
>>>>>>> main
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Eye, EyeOff } from '@/src/assets/icons';
import { useLoginStore } from '@/src/store/zustand/useLoginStore';
import { validateLogin, getErrorMessage } from '@/src/utils';
import { useAppToast, useNavigationHook } from '@/src/store/hooks';
import { useLoginUserMutation } from '@/src/store/redux-toolkit/api/userApi';
<<<<<<< HEAD
import { useRouter, useSearchParams } from 'next/navigation';
import { ReusableLabelWithStar } from '@/components/reusable/ReusableLabelWithStar';
=======
import { ReusableLabelWithStar } from '@/components/reusable/ReusableLabelWithStar';
import { useUser } from "@/src/store/redux-toolkit/hooks";
import UserExistCard from "../card/UserExistCard";

const LoginForm = () => {

>>>>>>> main

  const { email, password, secure, setEmail, setPassword, setSecure, reset } = useLoginStore();
  const { errors, valid } = validateLogin({ email, password });
  const { showToast } = useAppToast();
<<<<<<< HEAD
  const router = useRouter();
  const searchParams = useSearchParams();

  const callbackUrl = searchParams.get('callbackUrl')

=======
>>>>>>> main
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const { router } = useNavigationHook();
  const {isAuthenticated}=useUser();

<<<<<<< HEAD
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
        router.push(callbackUrl || '/');
        router.refresh();
      } else {
        showToast(res.message, 'error');
=======
  if (isAuthenticated) return <UserExistCard />
    const onSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!valid) {
        showToast(errors[0], 'error');
        return;
>>>>>>> main
      }
      try {
        const payload = { email, password };
        const res = await loginUser(payload).unwrap();
        if (res.success) {
          showToast(res.message, 'success');
          reset();
          router.replace('/notes');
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
          <div className='relative grid gap-2'>
            <div className='flex items-center'>
              <ReusableLabelWithStar htmlFor='password' label='Password' required />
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
              <button
                type='button'
                onClick={() => setSecure(!secure)}
                className='absolute transition -translate-y-1/2 right-3 top-1/2 text-muted-foreground hover:text-foreground'>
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
};

export default LoginForm;
