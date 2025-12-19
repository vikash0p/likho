'use client';
import { NAVBAR, NAVBAR_LOGGED_IN } from '@/src/constant/navbar.constant';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { ModeToggle } from '../user/ModeToggle';
import SearchBar from './SearchBar';
import { Avatar, AvatarFallback } from "../ui/avatar";
const Navbar = () => {
  const pathname = usePathname();
  const { isAuthenticated,user } = useAppSelector(state => state.user);

  const name=user?.user.name.split(' ').map((v)=>v[0]).join('');

  const MENU = isAuthenticated ? NAVBAR_LOGGED_IN : NAVBAR;

  const isActive = (path: string) => (pathname === path ? 'text-primary font-semibold' : '');

  return (
    <nav className='w-full fixed top-0 left-0 z-50  border-b border-border '>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4'>
        <Image src='/images/logo.png' alt='logo' width={100} height={100} className='w-20 h-auto' loading='eager' />
        <SearchBar />
        <ul className='hidden md:flex items-center gap-6'>
          {MENU.map(link => (
            <li key={link.path}>
              <Link href={link.path} className={`${isActive(link.path)}  transition-colors text-xl`}>
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            {isAuthenticated && (
              <Avatar className='h-12 w-12'>
                <AvatarFallback className='bg-secondary text-sm font-semibold'>
                  <Link href='/user' className={`${isActive('/user')}  transition-colors text-xl bg-secondary p-2`}>
                    {name}
                  </Link>
                </AvatarFallback>
              </Avatar>
            )}
          </li>
          <li>
            <ModeToggle />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
