'use client';

import { useCallback, useMemo, useState, type ChangeEvent, type FocusEvent, type FormEvent, memo } from 'react';

import Link from 'next/link';

import { ReusableLabelWithStar } from '@/components/auth/ReusableLabelWithStar';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import { Eye, EyeOff } from '@/src/assets/icons';

import { useAppToast, useNavigationHook } from '@/src/store/hooks';
import { useRegisterUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';

import { getErrorMessage, validateRegister } from '@/src/utils';
import UserExistCard from '@/components/auth/UserExistCard';

type FormField = 'name' | 'email' | 'password' | 'confirmPassword';

type RegisterFormState = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  securePassword: boolean;
  secureConfirm: boolean;
  hasSubmitted: boolean;
};

const INITIAL_FORM_STATE: RegisterFormState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  securePassword: true,
  secureConfirm: true,
  hasSubmitted: false,
};

const RegisterForm = () => {
  const [form, setForm] = useState<RegisterFormState>(INITIAL_FORM_STATE);
  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});

  const { name, email, password, confirmPassword, securePassword, secureConfirm, hasSubmitted } = form;

  const { router } = useNavigationHook();
  const { showToast } = useAppToast();
  const { isAuthenticated } = useUser();

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const formValues = useMemo(
    () => ({
      name,
      email: email.trim(),
      password,
      confirmPassword,
    }),
    [name, email, password, confirmPassword],
  );

  const currentValidation = useMemo(() => validateRegister(formValues), [formValues]);

  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as FormField;
    const value = e.target.value;

    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleInputBlur = useCallback((e: FocusEvent<HTMLInputElement>) => {
    const field = e.target.name as FormField;
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const toggleSecurePassword = useCallback(() => {
    setForm(prev => ({
      ...prev,
      securePassword: !prev.securePassword,
    }));
  }, []);

  const toggleSecureConfirm = useCallback(() => {
    setForm(prev => ({
      ...prev,
      secureConfirm: !prev.secureConfirm,
    }));
  }, []);

  const onSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      setForm(prev => ({
        ...prev,
        hasSubmitted: true,
      }));

      if (!currentValidation.valid) {
        showToast(currentValidation.errors[0], 'error');
        return;
      }

      try {
        const payload = {
          name: name.trim(),
          email: email.trim(),
          password,
          confirmPassword,
        };

        const res = await registerUser(payload).unwrap();

        if (res.success) {
          showToast(res.message, 'success');
          setForm({ ...INITIAL_FORM_STATE });
          setTouched({});
          router.replace('/login');
        } else {
          showToast(res.message, 'error');
        }
      } catch (error) {
        showToast(getErrorMessage(error), 'error');
      }
    },
    [currentValidation, name, email, password, confirmPassword, registerUser, showToast, router],
  );

  if (isAuthenticated) {
    return <UserExistCard />;
  }

  return (
    <Card className='w-full max-w-md gap-5 rounded-2xl border-border/70 py-7 shadow-xl shadow-foreground/5'>
      <CardHeader>
        <CardTitle>Create an Account</CardTitle>

        <CardDescription>Register to get started with your new account.</CardDescription>

        <CardAction>
          <Button variant='link' asChild>
            <Link href='/login'>Login</Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} className='flex flex-col gap-5' noValidate>
          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Name' htmlFor='name' required />

            <Input
              id='name'
              name='name'
              type='text'
              value={name}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              aria-invalid={Boolean((touched.name || hasSubmitted) && currentValidation.fieldErrors.name?.length)}
              aria-describedby={(touched.name || hasSubmitted) && currentValidation.fieldErrors.name?.[0] ? 'register-name-error' : undefined}
              placeholder='Your full name'
              autoComplete='name'
            />
            <p id='register-name-error' className='min-h-4 text-xs leading-4 text-destructive'>
              {(touched.name || hasSubmitted) && currentValidation.fieldErrors.name?.[0]}
            </p>
          </div>

          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Email' htmlFor='email' required />

            <Input
              id='email'
              name='email'
              type='email'
              value={email}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              aria-invalid={Boolean((touched.email || hasSubmitted) && currentValidation.fieldErrors.email?.length)}
              aria-describedby={(touched.email || hasSubmitted) && currentValidation.fieldErrors.email?.[0] ? 'register-email-error' : undefined}
              placeholder='Enter your email'
              autoComplete='email'
              autoCorrect='off'
              autoCapitalize='off'
              spellCheck={false}
            />
            <p id='register-email-error' className='min-h-4 text-xs leading-4 text-destructive'>
              {(touched.email || hasSubmitted) && currentValidation.fieldErrors.email?.[0]}
            </p>
          </div>

          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Password' htmlFor='password' required />

            <div className='relative'>
              <Input
                id='password'
                name='password'
                type={securePassword ? 'password' : 'text'}
                value={password}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                aria-invalid={Boolean((touched.password || hasSubmitted) && currentValidation.fieldErrors.password?.length)}
                aria-describedby={(touched.password || hasSubmitted) && currentValidation.fieldErrors.password?.[0] ? 'register-password-error' : undefined}
                placeholder='Enter your password'
                autoComplete='new-password'
                className='pr-10'
              />

              <button
                type='button'
                onClick={toggleSecurePassword}
                aria-label={securePassword ? 'Show password' : 'Hide password'}
                aria-pressed={!securePassword}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground'>
                {securePassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p id='register-password-error' className='min-h-4 text-xs leading-4 text-destructive'>
              {(touched.password || hasSubmitted) && currentValidation.fieldErrors.password?.[0]}
            </p>
          </div>

          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Confirm Password' htmlFor='confirmPassword' required />

            <div className='relative'>
              <Input
                id='confirmPassword'
                name='confirmPassword'
                type={secureConfirm ? 'password' : 'text'}
                value={confirmPassword}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                aria-invalid={Boolean((touched.confirmPassword || hasSubmitted) && currentValidation.fieldErrors.confirmPassword?.length)}
                aria-describedby={
                  (touched.confirmPassword || hasSubmitted) && currentValidation.fieldErrors.confirmPassword?.[0]
                    ? 'register-confirm-password-error'
                    : undefined
                }
                placeholder='Confirm your password'
                autoComplete='new-password'
                className='pr-10'
              />

              <button
                type='button'
                onClick={toggleSecureConfirm}
                aria-label={secureConfirm ? 'Show password' : 'Hide password'}
                aria-pressed={!secureConfirm}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground'>
                {secureConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p id='register-confirm-password-error' className='min-h-8 text-xs leading-4 text-destructive'>
              {(touched.confirmPassword || hasSubmitted) && currentValidation.fieldErrors.confirmPassword?.[0]}
            </p>
            <p className='text-xs text-muted-foreground'>Use a strong password that you can securely remember or store.</p>
          </div>

          <Button type='submit' className='h-11 w-full rounded-xl' disabled={isLoading}>
            {isLoading ? 'Registering...' : 'Register'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default memo(RegisterForm);
