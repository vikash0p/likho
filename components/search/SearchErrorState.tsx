'use client';

import { SearchX, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface SearchErrorStateProps {
  onRetry?: () => void;
}

export const SearchErrorState = ({ onRetry }: SearchErrorStateProps) => {
  return (
    <div className='min-h-[60vh] flex items-center justify-center px-4'>
      <Card className='w-full max-w-md border border-border/60 shadow-sm'>
        <CardHeader className='flex flex-col items-center text-center gap-3'>
          {/* Icon */}
          <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10'>
            <SearchX className='h-7 w-7 text-destructive' />
          </div>

          {/* Title */}
          <CardTitle className='text-lg font-semibold'>Search couldn’t load</CardTitle>

          {/* Description */}
          <CardDescription className='text-sm leading-relaxed'>
            Something went wrong while fetching your notes. Please check your internet connection or try again.
          </CardDescription>
        </CardHeader>

        {/* Actions */}
        <CardContent className='flex justify-center'>
          <Button onClick={onRetry} variant='outline' className='gap-2 rounded-full px-6'>
            <RotateCcw className='h-4 w-4' />
            Retry
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
