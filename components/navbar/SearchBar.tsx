'use client';

import { useId } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { useSearchState } from '@/src/store/zustand/useSearchState';
import { useNotes } from '@/src/store/hooks/useNotes';
import clsx from 'clsx';

const SearchBar = () => {
  const id = useId();
  const router = useRouter();

  const { search, setSearch, } = useSearchState();
  const { notes } = useNotes();

  const isDisabled = !search && notes.length === 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isDisabled) return;
    router.push('/notes/search');
    router.refresh();
  };

  return (
    <div className='w-full max-w-md space-y-2'>
      <Label htmlFor={id} className='text-sm font-medium sr-only'>
        Search notes
      </Label>

      <form onSubmit={handleSubmit}>
        <div
          className={clsx(
            'flex rounded-md shadow-xs transition-all',
            !isDisabled && 'focus-within:ring-1 focus-within:ring-primary/40 focus-within:border-primary',
          )}>
          {/* Input */}
          <Input
            id={id}
            type='search'
            placeholder='Search your notes...'
            value={search}
            disabled={isDisabled}
            onChange={e => setSearch(e.target.value)}
            className={clsx(
              '-me-px rounded-r-none shadow-none text-xs sm:text-sm',
              'focus-visible:z-10 focus-visible:ring-0  ',
              isDisabled && 'cursor-not-allowed opacity-60',
            )}
          />

          {/* Button */}
          <Button
            type='submit'
            disabled={isDisabled}
            className={clsx(
              'rounded-l-none px-8 sm:w-14 gap-1',
              isDisabled ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90',
            )}>
            <Search className='h-4 w-4' />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
