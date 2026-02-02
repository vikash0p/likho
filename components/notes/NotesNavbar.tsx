'use client';
import SearchBar from '../navbar/SearchBar';
import NavbarLinks from '../navbar/NavbarLinks';
import MobileNavbar from '../navbar/MobileNavbar';
import {  SidebarTrigger } from '@/components/ui/sidebar';

const NotesNavbar = () => {
  return (
    <nav className='w-full sticky top-0 left-0 z-50 bg-background'>
      <div className=' px-4 py-3 flex items-center justify-between gap-4 '>
        <SidebarTrigger className='md:hidden' variant={'default'} size={'lg'} />
        <SearchBar />
        <NavbarLinks />
        <MobileNavbar />
      </div>
    </nav>
  );
};

export default NotesNavbar;
