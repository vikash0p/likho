'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useUser } from "@/src/store/redux-toolkit/hooks";
import MobileNavbar from './MobileNavbar';
import NavbarLinks from './NavbarLinks';
import SearchBar from './SearchBar';

const Navbar = () => {
  const {isAuthenticated}=useUser();
  return (
    <nav className='w-full sticky top-0 left-0 z-50 bg-background'>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4 '>
        <Link href={'/'} passHref>
          <Image src='/images/logo.png' alt='logo' width={100} height={100} className='w-16 sm:w-20 h-auto' loading='eager' />
        </Link>
        { isAuthenticated && <SearchBar /> }
        <NavbarLinks />
        <MobileNavbar />
      </div>
    </nav>
  );
};

export default Navbar;
