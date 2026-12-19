'use client';
import { memo } from 'react';

import { SidebarTrigger } from '@/components/ui/sidebar';
import MobileNavbar from '../global-layout/MobileNavbar';
import NavbarLinks from '../global-layout/NavbarLinks';
import SearchBar from '../global-layout/SearchBar';

const NotesNavbar = () => {
  return (
    <nav className='w-full sticky top-0 left-0 z-50 bg-background'>
      <div className=' px-4 py-3 flex items-center justify-between gap-4 '>
        <SidebarTrigger className='' variant={'default'} size={'lg'} />
        <SearchBar />
        <NavbarLinks />
        <MobileNavbar />
      </div>
    </nav>
  );
};

export default memo(NotesNavbar);
