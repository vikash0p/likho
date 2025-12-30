'use client';

import { Skeleton } from '@/components/ui/skeleton';

const NotesLoading = () => {
  return (
    <>
      {Array.from({ length:20}).map((_, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: <ignore>
        <div key={index} className='h-56 w-ful rounded-xl p-4 relative  shadow-md space-y-3 bg-gray-300 dark:bg-neutral-900'>
          {/* Header */}
          <div className='flex items-start justify-between gap-3'>
            <div className='flex-1 space-y-2'>
              <Skeleton className='h-6 w-3/4' />
              <Skeleton className='h- w-1/2' />
            </div>

            <div className='flex gap-2'>
              <Skeleton className='size-8 rounded-md' />
              <Skeleton className='size-8 rounded-md' />
            </div>
          </div>

          {/* Content */}
          <div className='space-y-2 pt-2  h-32'>
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-4 w-[90%]' />
            <Skeleton className='h-4 w-[70%]' />
          </div>

          {/* Footer actions */}
          <div className='absolute bottom-4 left-4 right-4 flex items-center justify-between'>
            <Skeleton className='size-8 rounded-md' />
            <Skeleton className='h-6 w-20' />
          </div>
        </div>
      ))}
    </>
  );
};

export default NotesLoading;
