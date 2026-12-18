'use client';

import { MdDelete } from 'react-icons/md';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAppToast } from "@/src/store/hooks/useAppToast";
import { useDeleteNoteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';

const DeleteButton = ({ id }: { id: string }) => {
  const { userId } = useUser();
  const {showToast}=useAppToast();

  const [deleteNote, { isLoading }] = useDeleteNoteMutation();

  const onConfirm = async () => {
    try {
      await deleteNote({ id, userId }).unwrap();
      showToast('Note deleted successfully', 'success');
    } catch (error) {
      console.error('Failed to delete note', error);
      showToast('Failed to delete note', 'error');
    }
  };

  return (
    <Dialog>
      {/* Trigger */}
      <DialogTrigger asChild>
        <Button
          variant='destructive'
          size='icon'
          aria-label='Delete note'
>
          <MdDelete size={18} />
        </Button>
      </DialogTrigger>

      {/* Content */}
      <DialogContent className='sm:max-w-[420px] rounded-2xl'>
        <DialogHeader className='space-y-2'>
          <DialogTitle className='flex items-center gap-2 text-destructive'>
            <MdDelete size={20} />
            Delete note
          </DialogTitle>

          <DialogDescription className='text-sm leading-relaxed'>
            This note will be permanently removed.
            <br />
            <span className='font-medium text-destructive'>This action cannot be undone.</span>
          </DialogDescription>
        </DialogHeader>

        {/* Footer */}
        <DialogFooter className='gap-2'>
          <DialogClose asChild>
            <Button variant='outline' className='flex-1'>
              Cancel
            </Button>
          </DialogClose>

          <Button variant='destructive' onClick={onConfirm} disabled={isLoading} className='flex-1'>
            {isLoading ? 'Deleting…' : 'Yes, delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteButton;
