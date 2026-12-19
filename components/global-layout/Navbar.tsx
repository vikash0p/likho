'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useUser } from "@/src/store/redux-toolkit/hooks";
import MobileNavbar from './MobileNavbar';
import NavbarLinks from './NavbarLinks';
import SearchBar from './SearchBar';

const Navbar = () => {
  const { isAuthenticated } = useUser();

  return (
    <>
      <nav className='sticky top-0 left-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-xl'>
        <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6'>
          <Link href='/' aria-label='Likho home' className='shrink-0'>
            <Image src='/images/logo.png' alt='Likho' width={100} height={100} className='h-auto w-16 sm:w-20' priority />
          </Link>
          {isAuthenticated && <SearchBar />}
          <NavbarLinks />
        </div>
      </nav>
      <MobileNavbar />
    </>
  );
};

export default Navbar;
