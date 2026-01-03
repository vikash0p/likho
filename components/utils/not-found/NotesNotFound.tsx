/** biome-ignore-all lint/style/useImportType: <ignore> */
'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Plus, Loader2 } from 'lucide-react';
import useNavigationHook from '@/src/store/hooks/useNavigationHook';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface NotesNotFoundProps {
  isLoading?: boolean;
}

const NotesNotFound: React.FC<NotesNotFoundProps> = ({ isLoading = false }) => {
  const { navigate } = useNavigationHook();
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateNote = () => {
    setIsCreating(true);
    setTimeout(() => navigate('/notes/add'), 150);
  };

  return (
    <div
      aria-live='polite'
      className={cn(
        'mx-auto w-full max-w-sm text-center p-6 mt-10',
        'bg-gradient-to-b from-background/80 to-background/40',
        'backdrop-blur-sm border-2 border-dashed border-muted-foreground/20 rounded-xl animate-fade-in',
      )}>
      {/* Icon */}
      <div className='mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center bg-primary/10 text-primary'>
        <Plus className='h-6 w-6' />
      </div>

      <h2 className='text-2xl font-semibold tracking-tight'>No notes found</h2>

      <p className='mt-2 text-base leading-relaxed text-muted-foreground px-4'>Add a note to begin organizing and managing your information efficiently.</p>

      {/* Illustration */}
      <div className='relative mx-auto my-6 w-64 h-64'>
        <Image
          src='/images/add-notes.svg'
          alt='No notes illustration'
          width={256}
          height={256}
          priority
          className={cn('mx-auto opacity-90', isLoading && 'opacity-50')}
        />

        {isLoading && (
          <div className='absolute inset-0 flex items-center justify-center'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary' />
          </div>
        )}
      </div>

      {/* Action */}
      <Button
        onClick={handleCreateNote}
        disabled={isCreating || isLoading}
        size='lg'
        className='w-full gap-2 h-11 text-base font-medium'
        aria-label='Create new note'>
        {isCreating ? (
          <>
            <Loader2 className='h-4 w-4 animate-spin' />
            Creating...
          </>
        ) : (
          <>
            <Plus className='h-4 w-4' />
            Create Your First Note
          </>
        )}
      </Button>

      {/* Tip */}
      <p className='mt-3 text-xs text-muted-foreground'>Pro tip: Use tags to organize notes faster</p>
    </div>
  );
};

export default NotesNotFound;
