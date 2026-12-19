'use client';
import { memo } from 'react';

import { SidebarTrigger } from '@/components/ui/sidebar';
import MobileNavbar from '../global-layout/MobileNavbar';
import NavbarLinks from '../global-layout/NavbarLinks';
import SearchBar from '../global-layout/SearchBar';

const NotesNavbar = () => {
  return (
    <>
      <nav className='sticky top-0 left-0 z-40 w-full border-b border-border/70 bg-background/90 backdrop-blur-xl'>
        <div className='flex items-center justify-between gap-3 px-3 py-3 sm:px-5'>
          <SidebarTrigger className='shrink-0 rounded-xl' variant='outline' size='icon' />
          <SearchBar />
          <NavbarLinks />
        </div>
      </nav>
      <MobileNavbar />
    </>
  );
};

export default memo(NotesNavbar);
