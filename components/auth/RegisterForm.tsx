'use client';

import { useCallback, useMemo, useState, type ChangeEvent, type FormEvent, memo } from 'react';

import Link from 'next/link';

import { ReusableLabelWithStar } from '@/components/auth/ReusableLabelWithStar';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';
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

  const { name, email, password, confirmPassword, securePassword, secureConfirm, hasSubmitted } = form;

  const { router } = useNavigationHook();
  const { showToast } = useAppToast();
  const { isAuthenticated } = useUser();

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const formValues = useMemo(
    () => ({
      name,
      email,
      password,
      confirmPassword,
    }),
    [name, email, password, confirmPassword],
  );

  const debouncedValues = useDebouncedValue(formValues, 350);

  const debouncedValidation = useMemo(() => validateRegister(debouncedValues), [debouncedValues]);

  const currentValidation = useMemo(() => validateRegister(formValues), [formValues]);

  const isDebouncedCurrent = useMemo(
    () =>
      name === debouncedValues.name &&
      email === debouncedValues.email &&
      password === debouncedValues.password &&
      confirmPassword === debouncedValues.confirmPassword,
    [name, email, password, confirmPassword, debouncedValues],
  );

  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as FormField;
    const value = e.target.value;

    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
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
    <Card className='w-full max-w-sm'>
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
        <form onSubmit={onSubmit} className='flex flex-col gap-6' noValidate>
          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Name' htmlFor='name' required />

            <Input id='name' name='name' type='text' value={name} onChange={handleInputChange} placeholder='Your full name' autoComplete='name' />
          </div>

          <div className='grid gap-2'>
            <ReusableLabelWithStar label='Email' htmlFor='email' required />

            <Input
              id='email'
              name='email'
              type='email'
              value={email}
              onChange={handleInputChange}
              placeholder='Enter your email'
              autoComplete='email'
              autoCorrect='off'
              autoCapitalize='off'
              spellCheck={false}
            />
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
                placeholder='Confirm your password'
                autoComplete='new-password'
                className='pr-10'
                onPaste={e => {
                  e.preventDefault();
                  showToast('Pasting is not allowed in confirm password field', 'warning');
                }}
                onCut={e => {
                  e.preventDefault();
                  showToast('Cut operation is not allowed in confirm password field', 'warning');
                }}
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

            <p className='text-xs text-muted-foreground'>Please type your password. Pasting and cutting are disabled.</p>
          </div>

          {hasSubmitted && isDebouncedCurrent && !debouncedValidation.valid && (
            <p className='text-xs text-destructive' role='alert' aria-live='polite'>
              {debouncedValidation.errors[0]}
            </p>
          )}

          <Button type='submit' className='w-full' disabled={isLoading}>
            {isLoading ? 'Registering...' : 'Register'}
          </Button>
        </form>
      </CardContent>

      <CardFooter />
    </Card>
  );
};

export default memo(RegisterForm);
