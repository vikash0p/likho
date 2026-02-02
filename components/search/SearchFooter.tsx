'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface SearchFooterProps {
  resultsCount: number;
  onExport?: () => void;
  onTipsClick?: () => void;
  onAdvancedSearch?: () => void;
}

export const SearchFooter = ({ resultsCount, onExport, onTipsClick, onAdvancedSearch }: SearchFooterProps) => {
  return (
    <div className='mt-12 pt-8'>
      <Separator className='mb-6' />
      <div className='flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground'>
        <div className='flex items-center gap-6'>
          <Button variant='ghost' size='sm' onClick={onTipsClick} className='text-muted-foreground hover:text-foreground'>
            Search Tips
          </Button>
          <Button variant='ghost' size='sm' onClick={onAdvancedSearch} className='text-muted-foreground hover:text-foreground'>
            Advanced Search
          </Button>
        </div>
        <div className='flex flex-col sm:flex-row items-center gap-4'>
          <span>Found {resultsCount} notes</span>
          <Button variant='outline' size='sm' onClick={onExport} className='rounded-lg'>
            Export Results
          </Button>
        </div>
      </div>
    </div>
  );
};
