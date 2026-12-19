'use client';

import { useCallback, useMemo, useState, type ChangeEvent, type FocusEvent, type FormEvent, memo } from 'react';

import Link from 'next/link';

import { ReusableLabelWithStar } from '@/components/auth/ReusableLabelWithStar';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import { Eye, EyeOff } from '@/src/assets/icons';

import { useAppToast, useNavigationHook } from '@/src/store/hooks';
import { useLoginUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';

import { getErrorMessage, validateLogin } from '@/src/utils';
import UserExistCard from '@/components/auth/UserExistCard';

type LoginFormState = {
  email: string;
  password: string;
  secure: boolean;
};

type FormField = 'email' | 'password';

const INITIAL_FORM_STATE: LoginFormState = {
  email: '',
  password: '',
  secure: true,
};

const LoginForm = () => {
  const [form, setForm] = useState<LoginFormState>(INITIAL_FORM_STATE);
  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const { email, password, secure } = form;

  const formValues = useMemo(
    () => ({
      email,
      password,
    }),
    [email, password],
  );

  const currentValidation = useMemo(() => validateLogin(formValues), [formValues]);

  const { showToast } = useAppToast();
  const { router } = useNavigationHook();
  const { isAuthenticated } = useUser();

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as FormField;
    const value = e.target.value;

    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const toggleSecure = useCallback(() => {
    setForm(prev => ({
      ...prev,
      secure: !prev.secure,
    }));
  }, []);

  const handleInputBlur = useCallback((e: FocusEvent<HTMLInputElement>) => {
    const field = e.target.name as FormField;
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const onSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setHasSubmitted(true);

      if (!currentValidation.valid) {
        showToast(currentValidation.errors[0], 'error');
        return;
      }

      try {
        const payload = {
          email: email.trim(),
          password,
        };

        const res = await loginUser(payload).unwrap();

        if (res.success) {
          showToast(res.message, 'success');

          setForm({ ...INITIAL_FORM_STATE });
          setTouched({});
          setHasSubmitted(false);

          router.replace('/notes');
        } else {
          showToast(res.message, 'error');
        }
      } catch (error) {
        showToast(getErrorMessage(error), 'error');
      }
    },
    [currentValidation, email, password, loginUser, showToast, router],
  );

  if (isAuthenticated) {
    return <UserExistCard />;
  }

  return (
    <Card className='w-full max-w-md gap-5 rounded-2xl border-border/70 py-7 shadow-xl shadow-foreground/5'>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>

        <CardDescription>Enter your email below to login to your account.</CardDescription>

        <CardAction>
          <Button variant='link' asChild>
            <Link href='/register'>Register</Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} className='flex flex-col gap-4' noValidate>
          <div className='grid gap-2'>
            <ReusableLabelWithStar htmlFor='email' label='Email' required />

            <Input
              id='email'
              name='email'
              type='email'
              value={email}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              aria-invalid={Boolean((touched.email || hasSubmitted) && currentValidation.fieldErrors.email?.length)}
              aria-describedby={(touched.email || hasSubmitted) && currentValidation.fieldErrors.email?.[0] ? 'login-email-error' : undefined}
              placeholder='Enter your email'
              autoComplete='email'
              autoCorrect='off'
              autoCapitalize='off'
              spellCheck={false}
            />

            <p id='login-email-error' className='min-h-4 text-xs leading-4 text-destructive'>
              {(touched.email || hasSubmitted) && currentValidation.fieldErrors.email?.[0]}
            </p>
          </div>

          <div className='grid gap-2'>
            <ReusableLabelWithStar htmlFor='password' label='Password' required />

            <div className='relative'>
              <Input
                id='password'
                name='password'
                type={secure ? 'password' : 'text'}
                value={password}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                aria-invalid={Boolean((touched.password || hasSubmitted) && currentValidation.fieldErrors.password?.length)}
                aria-describedby={(touched.password || hasSubmitted) && currentValidation.fieldErrors.password?.[0] ? 'login-password-error' : undefined}
                placeholder='Enter your password'
                autoComplete='current-password'
                autoCorrect='off'
                autoCapitalize='off'
                spellCheck={false}
                className='pr-10'
              />

              <button
                type='button'
                onClick={toggleSecure}
                aria-label={secure ? 'Show password' : 'Hide password'}
                aria-pressed={!secure}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground'>
                {secure ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <p id='login-password-error' className='min-h-4 text-xs leading-4 text-destructive'>
              {(touched.password || hasSubmitted) && currentValidation.fieldErrors.password?.[0]}
            </p>
          </div>

          <Button type='submit' className='h-11 w-full rounded-xl' disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default memo(LoginForm);
