'use client';

import { Search, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface SearchResultsHeaderProps {
  searchTerm: string;
  resultsCount: number;
}

export const SearchResultsHeader = ({ searchTerm, resultsCount }: SearchResultsHeaderProps) => {
  return (
    <div className='mb-8'>
      <div className='flex items-center gap-3 mb-1'>
        <Search className='h-5 w-5 text-primary' />
        <span className='text-sm text-muted-foreground'>
          Showing {resultsCount} result{resultsCount !== 1 ? 's' : ''} for
        </span>
      </div>
      <div className='flex flex-col sm:flex-row sm:items-center gap-3'>
        <h1 className='text-2xl font-bold'>{searchTerm}</h1>
        <Badge variant='secondary' className='w-fit'>
          {resultsCount} found
        </Badge>
      </div>

      {/* Search Stats */}
      <div className='flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground'>
        <div className='flex items-center gap-2'>
          <div className='h-2 w-2 rounded-full bg-green-500'></div>
          <span>Sorted by relevance</span>
        </div>
        <div className='flex items-center gap-2'>
          <CheckCircle className='h-3 w-3 text-blue-500' />
          <span>Instant search</span>
        </div>
      </div>

      <Separator className='mt-6' />
    </div>
  );
};
