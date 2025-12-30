'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';

const SearchBar = () => {
  return (
    <div className='w-full md:px-5 lg:max-w-md'>
      <Link href='/notes/search' className='block'>
        <div className='relative'>
          {/* Search Icon */}
          <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />

          {/* Input */}
          <Input
            type='text'
            placeholder='Search your notes'
            readOnly
            className='
              pl-9
              text-xs sm:text-base
              placeholder:text-xs sm:placeholder:text-base
              cursor-pointer
            '
          />
        </div>
      </Link>
    </div>
  );
};

export default SearchBar;
