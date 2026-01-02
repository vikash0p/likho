'use client';

import { SearchX } from 'lucide-react';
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
      <Card className='w-full max-w-sm border border-border/60 shadow-sm'>
        <CardHeader className='flex flex-col items-center text-center gap-3'>
          {/* Icon */}
          <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-muted'>
            <SearchX className='h-7 w-7 text-muted-foreground' />
          </div>

          {/* Title */}
          <CardTitle className='text-lg font-semibold'>No results found</CardTitle>

          {/* Description */}
          <CardDescription className='text-sm leading-relaxed'>
            We couldn’t find any notes matching{' '}
            <Badge variant='secondary' className='mx-1'>
              {searchTerm}
            </Badge>
          </CardDescription>
        </CardHeader>

        <CardContent className='space-y-5 text-sm text-muted-foreground'>
          {/* Suggestions */}
          <div className='space-y-2'>
            <p className='font-medium text-foreground'>Try:</p>
            <ul className='space-y-1 pl-4 list-disc'>
              <li>Using different keywords</li>
              <li>Checking spelling</li>
              <li>Searching with broader terms</li>
            </ul>
          </div>

          {/* Action */}
          {onClearSearch && (
            <div className='flex justify-center pt-2'>
              <Button variant='outline' onClick={onClearSearch} className='rounded-full px-6'>
                Clear search
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
