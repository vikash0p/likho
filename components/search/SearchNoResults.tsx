'use client';

import { SearchX } from '@/src/assets/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SearchNoResultsProps {
  searchTerm: string;
  onClearSearch?: () => void;
}

export const SearchNoResults = ({ searchTerm, onClearSearch }: SearchNoResultsProps) => {
  return (
    <div className='min-h-[60vh] flex items-center justify-center px-4'>
      <Card className='w-full max-w-sm border shadow-sm border-border/60'>
        <CardHeader className='flex flex-col items-center gap-3 text-center'>
          <div className='flex items-center justify-center h-14 w-14 rounded-2xl bg-muted'>
            <SearchX className='h-7 w-7 text-muted-foreground' />
          </div>
          <CardTitle className='text-lg font-semibold'>No results found</CardTitle>
          <CardDescription className='text-sm leading-relaxed'>
            We couldn’t find any notes matching{' '}
            <Badge variant='secondary' className='mx-1'>
              {searchTerm}
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-5 text-sm text-muted-foreground'>
          <div className='space-y-2'>
            <p className='font-medium text-foreground'>Try:</p>
            <ul className='pl-4 space-y-1 list-disc'>
              <li>Using different keywords</li>
              <li>Checking spelling</li>
              <li>Searching with broader terms</li>
            </ul>
          </div>

          {onClearSearch && (
            <div className='flex justify-center pt-2'>
              <Button variant='outline' onClick={onClearSearch} className='px-6 rounded-full'>
                Clear search
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
