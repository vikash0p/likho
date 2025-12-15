'use client';
import { useState } from 'react';
import { useDeleteUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { Button } from '../ui/button';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useRouter } from 'next/navigation';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertTriangle, Loader2, Lock, Eye, EyeOff } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const DeleteUser = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordError, setShowPasswordError] = useState(false);
  const [deleteUser, { isLoading }] = useDeleteUserMutation();
  const { showToast } = useAppToast();
  const router = useRouter();

  const deleteUserHandler = async () => {
    // Validate password is entered
    if (!password.trim()) {
      setShowPasswordError(true);
      showToast('Please enter your password to confirm deletion', 'error');
      return;
    }

    try {
      // Pass the password in the request body
      await deleteUser({ password }).unwrap();
      showToast('Account deleted successfully', 'success');
      router.replace('/register');
    } catch (error: any) {
      console.log('🚀 ~ DeleteUser.tsx:28 ~ error:', error);

      // Handle specific error cases
      if (error?.data?.message?.toLowerCase().includes('password') || error?.status === 401) {
        showToast('Incorrect password. Please try again.', 'error');
        setShowPasswordError(true);
      } else {
        showToast('Failed to delete account. Please try again.', 'error');
      }
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (showPasswordError) {
      setShowPasswordError(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleCloseDialog = () => {
    // Reset form when dialog closes
    setPassword('');
    setShowPassword(false);
    setShowPasswordError(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading && password.trim()) {
      deleteUserHandler();
    }
  };

  return (
    <Dialog onOpenChange={open => !open && handleCloseDialog()}>
      <DialogTrigger asChild>
        <Button variant='outline' className='text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200'>
          Delete Account
        </Button>
      </DialogTrigger>

      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <div className='flex items-center gap-2 text-red-600'>
            <AlertTriangle className='h-5 w-5' />
            <DialogTitle>Delete Your Account</DialogTitle>
          </div>
          <DialogDescription className='pt-2'>This action cannot be undone. All your data will be permanently deleted.</DialogDescription>
        </DialogHeader>

        <div className='space-y-6 py-2'>
          <div className='space-y-3'>
            <p className='text-sm text-muted-foreground'>For security purposes, please enter your password to confirm account deletion.</p>

            <div className='space-y-2'>
              <div className='flex items-center justify-between'>
                <Label htmlFor='confirm-password' className='text-sm font-medium flex items-center gap-1'>
                  <Lock className='h-3.5 w-3.5' />
                  Confirm Password
                </Label>
                {showPasswordError && <span className='text-xs text-red-500 font-medium'>Password required</span>}
              </div>

              <div className='relative'>
                <Input
                  id='confirm-password'
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={handlePasswordChange}
                  onKeyDown={handleKeyDown}
                  placeholder='Enter your password'
                  className={`pr-10 ${showPasswordError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  disabled={isLoading}
                  onPaste={e => {
                    e.preventDefault();
                    showToast('Pasting is not allowed in confirm password field', 'warning');
                  }}
                  onCut={e => {
                    e.preventDefault();
                    showToast('Cut operation is not allowed in confirm password field', 'warning');
                  }}
                />
                <Button
                  type='button'
                  variant='ghost'
                  size='icon'
                  className='absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7'
                  onClick={togglePasswordVisibility}
                  disabled={isLoading}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <Eye className='h-4 w-4 text-muted-foreground' /> : <EyeOff className='h-4 w-4 text-muted-foreground' />}
                </Button>
              </div>

              {showPasswordError && !password.trim() && <p className='text-xs text-red-500 mt-1'>Please enter your current password to delete your account</p>}
            </div>
          </div>

          <div className='rounded-lg bg-red-50 border border-red-100 p-4'>
            <div className='flex items-start gap-3'>
              <AlertTriangle className='h-5 w-5 text-red-600 mt-0.5 shrink-0' />
              <div className='space-y-1'>
                <p className='text-sm font-medium text-red-800'>Warning</p>
                <p className='text-xs text-red-700'>
                  This action will permanently remove all your data including preferences, history, and settings. You will need to create a new account to use
                  our services again.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className='gap-2 sm:gap-0'>
          <DialogClose asChild>
            <Button variant='outline' disabled={isLoading}>
              Cancel
            </Button>
          </DialogClose>
          <Button onClick={deleteUserHandler} disabled={isLoading || !password.trim()} variant='destructive' className='gap-2'>
            {isLoading ? (
              <>
                <Loader2 className='h-4 w-4 animate-spin' />
                Deleting...
              </>
            ) : (
              'Delete Account'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteUser;
