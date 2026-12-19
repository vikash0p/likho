'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';

import { FaStar, MdPushPin, Pin, Star } from '@/src/assets/icons';
import { useNavigationHook } from '@/src/store/hooks';
import { useGetNoteByIdQuery, useUpdateNoteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useNoteEditorStore } from '@/src/store/zustand/useNoteEditorStore';

import SingleFolderDropdown from '../SingleNotes/SingleFolderDropdown';
import { Button } from '../ui/button';

const SingleNotes = () => {
  const { singleNotes } = useParams<{ singleNotes: string }>();

  const { replace } = useNavigationHook();

  const { data } = useGetNoteByIdQuery(singleNotes);

  const [updateNote, { isLoading: isSaving }] = useUpdateNoteMutation();

  const { title, content, folder, isPinned, isFavourite, color, reminder, setField, hydrate } = useNoteEditorStore();

  useEffect(() => {
    if (data?.data) {
      hydrate(data.data);
    }
  }, [data?.data, hydrate]);

  const handleSave = async (): Promise<void> => {
    const note = data?.data;
    const userId = note?.userId?._id;

    if (!note || !userId) {
      return;
    }

    try {
      await updateNote({
        id: singleNotes,
        userId,
        payload: {
          title,
          content,
          folder,
          isPinned,
          isFavourite,
          color,
          reminder,
        },
      }).unwrap();

      replace('/notes');
    } catch (error: unknown) {
      console.error('Failed to update note:', error);
    }
  };

  return (
    <form className='rounded-xl border px-4 pb-20'>
      <div className='space-y-6 p-6'>
        <div className='flex items-center justify-between'>
          <div className='flex w-full flex-row gap-10'>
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

          <Button type='button' onClick={handleSave} disabled={isSaving || !data?.data}>
            {isSaving ? 'Saving...' : 'Save note'}
          </Button>
        </div>

        <input
          type='text'
          value={title}
          onChange={e => setField('title', e.target.value)}
          placeholder='Untitled note'
          className='w-full bg-transparent text-4xl font-semibold placeholder:text-muted-foreground focus:outline-none'
        />

        <textarea
          value={content}
          onChange={e => setField('content', e.target.value)}
          placeholder='Start writing your note...'
          className='min-h-[360px] w-full resize-none bg-transparent text-lg leading-relaxed placeholder:text-muted-foreground focus:outline-none'
        />
      </div>
    </form>
  );
};

export default SingleNotes;
