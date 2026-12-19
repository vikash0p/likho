'use client';

import type { FormEvent, ReactNode } from 'react';

import { FaStar, MdPushPin, Pin, Star } from '@/src/assets/icons';
import { Button } from '../ui/button';

type NoteEditorUIProps = {
  title: string;
  content: string;
  isPinned: boolean;
  isFavourite: boolean;
  isSaving: boolean;
  isSaveDisabled?: boolean;
  folderControl: ReactNode;
  titlePlaceholder?: string;
  saveLabel?: string;
  onTitleChange: (value: string) => void;
  onContentChange: (value: string) => void;
  onTogglePinned: () => void;
  onToggleFavourite: () => void;
  onSave: () => void | Promise<void>;
};

const NoteEditorUI = ({
  title,
  content,
  isPinned,
  isFavourite,
  isSaving,
  isSaveDisabled = false,
  folderControl,
  titlePlaceholder = 'Untitled note',
  saveLabel = 'Save note',
  onTitleChange,
  onContentChange,
  onTogglePinned,
  onToggleFavourite,
  onSave,
}: NoteEditorUIProps) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isSaving && !isSaveDisabled) {
      void onSave();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='mx-auto mb-24 mt-4 w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-sm sm:mt-6 lg:mb-10'>
      <div className='flex flex-col gap-4 border-b p-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex flex-wrap items-center gap-4'>
          {folderControl}

          <div className='flex items-center gap-2'>
            <Button
              type='button'
              variant={isPinned ? 'default' : 'outline'}
              size='icon'
              onClick={onTogglePinned}
              aria-label={isPinned ? 'Unpin note' : 'Pin note'}
              aria-pressed={isPinned}>
              {isPinned ? <MdPushPin size={20} className='rotate-45' /> : <Pin size={20} />}
            </Button>

            <Button
              type='button'
              variant={isFavourite ? 'default' : 'outline'}
              size='icon'
              onClick={onToggleFavourite}
              aria-label={isFavourite ? 'Remove favourite' : 'Favourite note'}
              aria-pressed={isFavourite}>
              {isFavourite ? <FaStar size={18} className='fill-current' /> : <Star size={18} />}
            </Button>
          </div>
        </div>

        <Button type='submit' disabled={isSaving || isSaveDisabled} className='w-full sm:w-auto'>
          {isSaving ? 'Saving...' : saveLabel}
        </Button>
      </div>

      <div className='space-y-6 p-5 sm:p-8'>
        <div className='space-y-2'>
          <label htmlFor='note-title' className='text-xs font-medium uppercase tracking-wider text-muted-foreground'>
            Note title
          </label>

          <input
            id='note-title'
            type='text'
            value={title}
            onChange={e => onTitleChange(e.target.value)}
            placeholder={titlePlaceholder}
            className='w-full bg-transparent text-3xl font-semibold tracking-tight placeholder:text-muted-foreground/50 focus:outline-none sm:text-4xl'
          />
        </div>

        <div className='space-y-2'>
          <label htmlFor='note-content' className='text-xs font-medium uppercase tracking-wider text-muted-foreground'>
            Your content
          </label>

          <textarea
            id='note-content'
            value={content}
            onChange={e => onContentChange(e.target.value)}
            placeholder='Start writing your thoughts...'
            className='min-h-[300px] w-full resize-y bg-transparent text-base leading-7 placeholder:text-muted-foreground/50 focus:outline-none sm:min-h-[400px] sm:text-lg sm:leading-8'
          />
        </div>

        <div className='flex justify-end border-t pt-4'>
          <span className='text-xs text-muted-foreground'>{content.length} characters</span>
        </div>
      </div>
    </form>
  );
};

export default NoteEditorUI;
