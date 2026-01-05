/** biome-ignore-all lint/style/useImportType: <ignore> */
'use client';

import { Button } from '@/components/ui/button';
import { Star, Heart, Plus, Sparkles } from '@/src/assets/icons';
import {useNavigationHook} from '@/src/store/hooks';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';


interface FavouriteNotesNotFoundProps {
  isLoading?: boolean;
  hasRegularNotes?: boolean;
}

const FavouriteNotesNotFound: React.FC<FavouriteNotesNotFoundProps> = ({ isLoading = false, hasRegularNotes = true }) => {
  const { navigate } = useNavigationHook();
  const [isNavigating, setIsNavigating] = useState(false);
  const id=useId();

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
        'mx-auto w-full max-w-md text-center p-8 mt-10',
        'bg-linear-to-b from-background to-background/80',
        'border-2 border-dashed border-primary/20 rounded-2xl',
        'animate-fade-in',
      )}>
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {[...Array(3)].map((_, i) => (
          <Heart
            key={id}
            className={cn(
              'absolute text-primary/10',
              i === 0 && 'top-4 left-4 h-8 w-8 animate-float-slow',
              i === 1 && 'top-12 right-6 h-6 w-6 animate-float',
              i === 2 && 'bottom-8 left-10 h-10 w-10 animate-float-slower',
            )}
          />
        ))}
      </div>

      <div className='relative z-10'>
        <div className='flex items-center justify-center w-20 h-20 mx-auto mb-6 border-2 rounded-full bg-linear-to-br from-primary/10 to-pink-500/10 border-primary/20'>
          <Star className='w-10 h-10 text-yellow-500' fill='currentColor' />
        </div>

        <h2 className='mb-3 text-2xl font-bold tracking-tight'>Your Favorite Notes Awaits</h2>

        <p className='mb-6 text-muted-foreground'>
          {hasRegularNotes
            ? 'Mark notes as favorites to access them quickly from here. Perfect for important references!'
            : 'Create notes first, then star your favorites for easy access.'}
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
                    <Star className='w-4 h-4' />
                    Browse & Star Notes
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
              <span>Click star on notes</span>
            </div>
            <div className='flex items-center gap-2 p-2 rounded-lg bg-secondary/50'>
              <Heart className='w-3 h-3 text-pink-500 shrink-0' />
              <span>Find favorites here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavouriteNotesNotFound;
