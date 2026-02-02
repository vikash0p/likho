'use client';

import { SearchX, RotateCcw } from '@/src/assets/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface SearchErrorStateProps {
  onRetry?: () => void;
}

export const SearchErrorState = ({ onRetry }: SearchErrorStateProps) => {
  return (
    <div className='min-h-[60vh] flex items-center justify-center px-4'>
      <Card className='w-full max-w-md border shadow-sm border-border/60'>
        <CardHeader className='flex flex-col items-center gap-3 text-center'>
          <div className='flex items-center justify-center h-14 w-14 rounded-2xl bg-destructive/10'>
            <SearchX className='h-7 w-7 text-destructive' />
          </div>
          <CardTitle className='text-lg font-semibold'>Search couldn’t load</CardTitle>
          <CardDescription className='text-sm leading-relaxed'>
            Something went wrong while fetching your notes. Please check your internet connection or try again.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex justify-center'>
          <Button onClick={onRetry} variant='outline' className='gap-2 px-6 rounded-full'>
            <RotateCcw className='w-4 h-4' />
            Retry
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
