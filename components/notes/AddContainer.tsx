'use client';
import { memo } from 'react';

import { FaStar, MdPushPin, Pin, Star } from '@/src/assets/icons';
import { useNavigationHook } from '@/src/store/hooks';
import { useCreateNoteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { useCreateNotesStore } from '@/src/store/zustand/useCreateNotesStore';
import SingleFolderDropdown from './SingleFolderDropdown';
import { Button } from '../ui/button';

const NoteEditor = () => {
  const { userId } = useUser();
  const { replace } = useNavigationHook();
  const [createNote, { isLoading: isSaving }] = useCreateNoteMutation();
  const { title, content, folder, isPinned, isFavourite, setField } = useCreateNotesStore();

  const handleSave = async () => {
    try {
      await createNote({
        userId,
        payload: { title, content, folder, isPinned, isFavourite },
      }).unwrap();
      replace('/notes');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className='px-4 pb-20 border rounded-xl'>
      <div className='p-6 space-y-6 '>
        <div className='flex items-center justify-between'>
          <div className='flex flex-row w-full gap-10'>
            <SingleFolderDropdown />
            <div className='flex items-center gap-3'>
              <Button
                type='button'
                variant={isPinned ? 'default' : 'outline'}
                size='icon'
                onClick={() => setField('isPinned', !isPinned)}
                aria-label='Pin note'>
                {isPinned ? <MdPushPin size={20} className='rotate-45' /> : <Pin size={20} />}
              </Button>

              <Button
                type='button'
                variant={isFavourite ? 'default' : 'outline'}
                size='icon'
                onClick={() => setField('isFavourite', !isFavourite)}
                aria-label='Favourite note'>
                {isFavourite ? <FaStar size={18} className='fill-current' /> : <Star size={18} />}
              </Button>
            </div>
          </div>
          <div className=''>
            <Button
              onClick={handleSave}
              disabled={isSaving || !title || !content}
              className='disabled:cursor-not-allowed disabled:pointer-events-auto disabled:opacity-50'>
              {isSaving ? 'Saving…' : 'Save note'}
            </Button>
          </div>
        </div>
        <input
          type='text'
          value={title}
          onChange={e => setField('title', e.target.value)}
          placeholder='Add a title...'
          className='w-full text-4xl font-semibold bg-transparent focus:outline-none placeholder:text-muted-foreground'
        />
        <textarea
          value={content}
          onChange={e => setField('content', e.target.value)}
          placeholder='Start writing your note...'
          className='
            w-full min-h-[360px] resize-none
            bg-transparent text-lg leading-relaxed
            focus:outline-none
            placeholder:text-muted-foreground
          '
        />
      </div>
    </form>
  );
};

export default memo(NoteEditor);
