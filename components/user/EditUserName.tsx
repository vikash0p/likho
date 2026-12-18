'use client';

import { useRouter } from "next/navigation";
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useUpdateUserMutation } from "@/src/store/redux-toolkit/api/userApi";
import { useEditNameStore } from '@/src/store/zustand/useEditNameStore';
import { ReusableLabelWithStar } from "../reusable/ReusableLabelWithStar";


export function EditUserName() {
  const { name, setName, reset } = useEditNameStore();
  const { showToast } = useAppToast();
  const [updateUserName, { isLoading }] = useUpdateUserMutation();
  const router=useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Name is required', 'error');
      return;
    }

    try {
      await updateUserName({ name }).unwrap();
      showToast('Name updated successfully', 'success');
      reset();
        router.replace('/user')
      document.getElementById('close-edit-name')?.click();
    } catch (error: any) {
      showToast(error?.data?.message || 'Failed to update name', 'error');
    }
  };

  return (
<form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Name</DialogTitle>
            <DialogDescription>Update your display name and save changes.</DialogDescription>
          </DialogHeader>

          <div className='grid gap-4 py-4'>
            <div className='grid gap-2'>
              <ReusableLabelWithStar label='Name' required />
              <Input id='name' value={name} onChange={e => setName(e.target.value)} placeholder='Enter your name' autoFocus />
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button id='close-edit-name' variant='outline'>
                Cancel
              </Button>
            </DialogClose>

            <Button type='submit' disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
  );
}
