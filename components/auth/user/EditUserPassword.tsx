'use client';
import type React from 'react';
import { Button } from '@/components/ui/button';
import { DialogClose, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from '@/src/assets/icons';
import { useNavigationHook } from '@/src/store/hooks';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useUpdateUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { useEditAccountStore } from '@/src/store/zustand/useEditAccountStore';
import { ReusableLabelWithStar } from '@/components/auth/ReusableLabelWithStar';

export const EditUserPassword = () => {
  const {
    name,
    currentPassword,
    password,
    confirmPassword,
    showCurrentPassword,
    showPassword,
    showConfirmPassword,
    setName,
    setCurrentPassword,
    setPassword,
    setConfirmPassword,
    toggleCurrentPassword,
    togglePassword,
    toggleConfirmPassword,
    reset,
  } = useEditAccountStore();

  const { user } = useUser();
  const email = user?.user?.email ?? '';

  const { showToast } = useAppToast();
  const [updateUser, { isLoading }] = useUpdateUserMutation();
  const { router } = useNavigationHook();
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    try {
      await updateUser({
        name,
        currentPassword,
        password,
        confirmPassword,
      }).unwrap();

      showToast('Account updated successfully', 'success');
      reset();
      router.replace('/login');
    } catch (error: any) {
      showToast(error?.data?.message || 'Failed to update account', 'error');
    }
  };

  return (
    <form onSubmit={onSubmit} className='flex flex-col gap-6'>
      <div className='grid gap-2'>
        <Label>Email</Label>
        <Input value={email} disabled className='cursor-not-allowed opacity-70' />
      </div>

      <div className='grid gap-2'>
        <ReusableLabelWithStar label='Full Name' />
        <Input value={name} onChange={e => setName(e.target.value)} placeholder='Enter your name (optional)' />
      </div>

      <div className='grid gap-2'>
        <ReusableLabelWithStar label='Current Password' required />
        <div className='relative'>
          <Input
            type={showCurrentPassword ? 'text' : 'password'}
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            placeholder='Enter current password'
          />
          <button type='button' onClick={toggleCurrentPassword} className='absolute -translate-y-1/2 right-3 top-1/2'>
            {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <div className='grid gap-2'>
        <ReusableLabelWithStar label='New Password' required />
        <div className='relative'>
          <Input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder='Enter new password' />
          <button type='button' onClick={togglePassword} className='absolute -translate-y-1/2 right-3 top-1/2'>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <div className='grid gap-2'>
        <ReusableLabelWithStar label='Confirm Password' required />
        <div className='relative'>
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder='Confirm new password'
          />
          <button type='button' onClick={toggleConfirmPassword} className='absolute -translate-y-1/2 right-3 top-1/2'>
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <DialogFooter>
        <DialogClose asChild>
          <Button variant='outline'>Cancel</Button>
        </DialogClose>
        <Button type='submit' disabled={isLoading}>
          {isLoading ? 'Updating...' : 'Update Password'}
        </Button>
      </DialogFooter>
    </form>
  );
};
