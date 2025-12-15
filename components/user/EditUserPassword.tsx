'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';

import { useEditAccountStore } from '@/src/store/zustand/useEditAccountStore';
import { useUpdateUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { ReusableLabelWithStar } from "../reusable/ReusableLabelWithStar";
import { useRouter } from "next/navigation";



/* ---------- Component ---------- */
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

  const { user } = useAppSelector(state => state.user);
  const email = user?.user?.email ?? '';

  const { showToast } = useAppToast();
  const [updateUser, { isLoading }] = useUpdateUserMutation();
  const router=useRouter();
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

      {/* Email */}
      <div className='grid gap-2'>
        <Label>Email</Label>
        <Input value={email} disabled className='opacity-70 cursor-not-allowed' />
      </div>

      {/* Full Name (Optional) */}
      <div className='grid gap-2'>
        <ReusableLabelWithStar label='Full Name' />
        <Input value={name} onChange={e => setName(e.target.value)} placeholder='Enter your name (optional)' />
      </div>

      {/* Current Password */}
      <div className='grid gap-2'>
        <ReusableLabelWithStar label='Current Password' required />
        <div className='relative'>
          <Input
            type={showCurrentPassword ? 'text' : 'password'}
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            placeholder='Enter current password'
          />
          <button type='button' onClick={toggleCurrentPassword} className='absolute right-3 top-1/2 -translate-y-1/2'>
            {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* New Password */}
      <div className='grid gap-2'>
        <ReusableLabelWithStar label='New Password' required />
        <div className='relative'>
          <Input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder='Enter new password' />
          <button type='button' onClick={togglePassword} className='absolute right-3 top-1/2 -translate-y-1/2'>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div className='grid gap-2'>
        <ReusableLabelWithStar label='Confirm Password' required />
        <div className='relative'>
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder='Confirm new password'
          />
          <button type='button' onClick={toggleConfirmPassword} className='absolute right-3 top-1/2 -translate-y-1/2'>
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
