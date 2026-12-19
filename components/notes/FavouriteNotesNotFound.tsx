'use client';

import { useState, type FC } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Heart, Pin, Plus, Sparkles, Star } from '@/src/assets/icons';
import {useNavigationHook} from '@/src/store/hooks';


interface FavouriteNotesNotFoundProps {
  isLoading?: boolean;
  hasRegularNotes?: boolean;
  collection?: 'favorites' | 'pinned';
}

const FavouriteNotesNotFound: FC<FavouriteNotesNotFoundProps> = ({
  isLoading = false,
  hasRegularNotes = true,
  collection = 'favorites',
}) => {
  const { navigate } = useNavigationHook();
  const [isNavigating, setIsNavigating] = useState(false);
  const isPinned = collection === 'pinned';
  const itemName = isPinned ? 'pinned' : 'favorite';
  const DecorationIcon = isPinned ? Pin : Heart;
  const ActionIcon = isPinned ? Pin : Star;

  const handleBrowseNotes = () => {
    setIsNavigating(true);
    setTimeout(() => navigate('/notes'), 150);
  };

  const handleCreateFavoriteNote = () => {
    setIsNavigating(true);
    setTimeout(() => navigate('/notes/add'), 150);
  };

  return (
    <div
      aria-live='polite'
      className={cn(
        'relative mx-auto mt-8 w-full max-w-lg overflow-hidden rounded-2xl border border-dashed border-primary/25 bg-card p-6 text-center shadow-sm sm:p-8',
        'bg-linear-to-b from-card to-background',
        'animate-fade-in',
      )}>
      <div className='pointer-events-none absolute inset-0 overflow-hidden'>
        <DecorationIcon className='absolute left-4 top-4 h-8 w-8 text-primary/10' />
        <DecorationIcon className='absolute right-6 top-12 h-6 w-6 text-primary/10' />
        <DecorationIcon className='absolute bottom-8 left-10 h-10 w-10 text-primary/10' />
      </div>

      <div className='relative z-10'>
        <div className='mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary'>
          <ActionIcon className='h-8 w-8' />
        </div>

        <h2 className='mb-3 text-2xl font-bold tracking-tight'>No {itemName} notes yet</h2>

        <p className='mx-auto mb-6 max-w-sm text-sm leading-6 text-muted-foreground'>
          {hasRegularNotes
            ? `Mark notes as ${itemName} to keep them easy to find here.`
            : `Create a note first, then mark it as ${itemName}.`}
        </p>

        <div className='space-y-3'>
          {hasRegularNotes ? (
            <>
              <Button
                onClick={handleBrowseNotes}
                disabled={isNavigating || isLoading}
                size='lg'
                className='w-full gap-2'
                aria-label='Browse all notes to find favorites'>
                {isNavigating ? (
                  <>
                    <Sparkles className='w-4 h-4 animate-spin' />
                    Navigating...
                  </>
                ) : (
                  <>
                    <ActionIcon className='h-4 w-4' />
                    {isPinned ? 'Browse & Pin Notes' : 'Browse & Star Notes'}
                  </>
                )}
              </Button>

              <p className='text-sm text-muted-foreground'>
                or{' '}
                <button
                  type='button'
                 onClick={handleCreateFavoriteNote} disabled={isNavigating || isLoading} className='font-medium text-primary hover:underline'>
                  create a new note
                </button>
              </p>
            </>
          ) : (
            <Button
              onClick={handleCreateFavoriteNote}
              disabled={isNavigating || isLoading}
              size='lg'
              className='w-full gap-2'
              aria-label='Create your first note'>
              {isNavigating ? (
                <>
                  <Sparkles className='w-4 h-4 animate-spin' />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className='w-4 h-4' />
                  Create First Note
                </>
              )}
            </Button>
          )}
        </div>

        <div className='pt-6 mt-8 border-t'>
          <div className='inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-primary/5'>
            <Sparkles className='w-3 h-3 text-primary' />
            <span className='text-xs font-medium'>Quick Tips</span>
          </div>
          <div className='grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 text-muted-foreground'>
            <div className='flex items-center gap-2 p-2 rounded-lg bg-secondary/50'>
              <Star className='w-3 h-3 text-yellow-500 shrink-0' />
              <span>{isPinned ? 'Click pin on notes' : 'Click star on notes'}</span>
            </div>
            <div className='flex items-center gap-2 p-2 rounded-lg bg-secondary/50'>
              {isPinned ? <Pin className='h-3 w-3 shrink-0 text-primary' /> : <Heart className='h-3 w-3 shrink-0 text-pink-500' />}
              <span>Find {itemName} notes here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavouriteNotesNotFound;
