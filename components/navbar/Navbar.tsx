'use client';

import Image from 'next/image';
import SearchBar from './SearchBar';
import NavbarLinks from './NavbarLinks';
import MobileNavbar from "./MobileNavbar";

const Navbar = () => {
  return (
    <nav className='w-full fixed top-0 left-0 z-50 bg-background'>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4 '>
        <Image src='/images/logo.png' alt='logo' width={100} height={100} className='w-16 sm:w-20 h-auto' loading='eager' />
        <SearchBar />
        <NavbarLinks />
        <MobileNavbar />
      </div>
    </nav>
  );
};

export default Navbar;
