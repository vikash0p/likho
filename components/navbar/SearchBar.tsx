'use client';
import Link from "next/link";
import { Input } from '../ui/input';

const SearchBar = () => {
  return (
    <div className='w-full  md:px-5 lg:max-w-md'>
      <Link href={'/search'}>
        <Input
          type='text'
          placeholder='Search your notes'
          className='
          w-full
          text-xs sm:text-base
          placeholder:text-xs sm:placeholder:text-base
        '
        />
      </Link>
    </div>
  );
};

export default SearchBar;
