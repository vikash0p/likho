'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useGetNoteByIdQuery, useUpdateNoteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useNoteEditorStore } from '@/src/store/zustand/useNoteEditorStore';
import { Button } from '../ui/button';
import SingleFolderDropdown from '../SingleNotes/SingleFolderDropdown';
import { MdPushPin, Pin, Star, FaStar } from '@/src/assets/icons';
import useNavigationHook from "@/src/store/hooks/useNavigationHook";

const NoteEditor = () => {
  const { singleNotes } = useParams() as any;
  const {replace}=useNavigationHook();

  const { data } = useGetNoteByIdQuery(singleNotes);
  const [updateNote, { isLoading: isSaving }] = useUpdateNoteMutation();

  const { title, content, folder, isPinned, isFavourite, color, reminder, setField, hydrate } = useNoteEditorStore();

  useEffect(() => {
    if (data?.data) {
      hydrate(data.data);
    }
  }, [data, hydrate]);

  const handleSave = async () => {
    try {
      await updateNote({
        id: singleNotes,
        userId: data?.data?.userId?._id,
        payload: { title, content, folder, isPinned, isFavourite, color, reminder },
      }).unwrap();
      replace('/notes');

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className=' px-4 pb-20 border rounded-xl'>
      {/* Editor Card */}
      <div className=' p-6 space-y-6'>
        <div className='flex items-center justify-between'>
          <div className="flex flex-row gap-10 w-full">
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
            <Button type='button' onClick={handleSave} disabled={isSaving} className=''>
              {isSaving ? 'Saving…' : 'Save note'}
            </Button>
          </div>
        </div>
        {/* Title */}
        <input
          type='text'
          value={title}
          onChange={e => setField('title', e.target.value)}
          placeholder='Untitled note'
          className='
            w-full text-4xl font-semibold
            bg-transparent focus:outline-none
            placeholder:text-muted-foreground
          '
        />

        {/* Toolbar */}

        {/* Content */}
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
        {/* Save Button */}
      </div>
    </form>
  );
};

export default NoteEditor;
