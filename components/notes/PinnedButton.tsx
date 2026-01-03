'use client';
import React from 'react';
import { MdPushPin } from 'react-icons/md';
import { Pin } from 'lucide-react';
import { useTogglePinMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from "@/src/store/redux-toolkit/hooks";

const PinnedButton = ({ isPinned, id }: { isPinned: boolean; id: string }) => {

  const {user}=useUser();
  const userId=user?.user._id as string;
  const [togglePin, { isLoading }] = useTogglePinMutation();

  const PinToggleHandler = async () => {
    if (!id) return;

    try {
      await togglePin({ id, userId }).unwrap();
    } catch (error) {
      console.error('Failed to toggle favourite', error);
    }
  };

  return (
    <button
      type='button'
      onClick={PinToggleHandler}
      disabled={isLoading}
      aria-label='Toggle favourite'
      className='transition-transform hover:scale-110 disabled:opacity-50'>
      {isPinned ? <MdPushPin size={18} className='text-green-500' /> : <Pin size={18} className='' />}
    </button>
  );
};

export default PinnedButton;
