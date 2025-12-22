'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { NAVBAR, NAVBAR_LOGGED_IN } from '@/src/constant/navbar.constant';
import { useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { getInitials } from "@/src/utils/getInitials";

const NavbarLinks = () => {
  const pathname = usePathname();
  const { isAuthenticated, user } = useAppSelector(state => state.user);

  const MENU = isAuthenticated ? NAVBAR_LOGGED_IN : NAVBAR;

  const isActive = (path: string) => (pathname === path ? 'text-primary font-semibold' : '');

  const name = getInitials(user?.user?.name);
  return (
    <ul className='hidden lg:flex items-center gap-6'>
      {MENU.map(link => (
        <li key={link.path}>
          <Link href={link.path} className={`${isActive(link.path)} transition-colors text-xl`}>
            {link.name}
          </Link>
        </li>
      ))}

      {isAuthenticated && (
        <li>
          <Avatar className='h-12 w-12'>
            <AvatarFallback className='bg-secondary text-lg font-semibold'>
              <Link href='/user' className={`${isActive('/user')} transition-colors`}>
                {name}
              </Link>
            </AvatarFallback>
          </Avatar>
        </li>
      )}


    </ul>
  );
};

export default NavbarLinks;
