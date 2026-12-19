'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { NAVBAR, NAVBAR_LOGGED_IN } from '@/src/constant/navbar.constant';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { getInitials } from '@/src/utils/getInitials';

import { Avatar, AvatarFallback } from '../ui/avatar';

const NavbarLinks = () => {
  const pathname = usePathname();
  const { isAuthenticated, user } = useUser();

  const MENU = isAuthenticated ? NAVBAR_LOGGED_IN : NAVBAR;

  const isActive = (path: string) => {
    return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
  };

  const name = getInitials(user?.user?.name ?? '');

  return (
    <ul className='hidden items-center gap-1 lg:ml-auto lg:flex'>
      {MENU.map(link => {
        const active = isActive(link.path);

        return (
          <li key={link.path}>
            <Link
              href={link.path}
              aria-current={active ? 'page' : undefined}
              className={`
                relative flex items-center rounded-lg px-5 py-1.5
                text-sm font-medium
                transition-all duration-200 ease-in-out
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-primary focus-visible:ring-offset-2
                ${active ? 'bg-primary/10 text-primary shadow-sm' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}
              `}>
              {link.name}

              {active && <span className='absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary' />}
            </Link>
          </li>
        );
      })}

      {isAuthenticated && (
        <li className='ml-3 border-l border-border pl-4'>
          <Link
            href='/user'
            aria-label='Your profile'
            aria-current={isActive('/user') ? 'page' : undefined}
            title='Your profile'
            className='
              flex items-center justify-center rounded-full
              outline-none ring-offset-background
              transition-all duration-200
              hover:scale-105 hover:shadow-md
              focus-visible:ring-2 focus-visible:ring-primary
              focus-visible:ring-offset-2
            '>
            <Avatar className='h-9 w-9 border border-border shadow-sm'>
              <AvatarFallback
                className='
                  bg-gradient-to-br from-primary/20 to-primary/5
                  text-sm font-semibold text-primary
                '>
                {name}
              </AvatarFallback>
            </Avatar>
          </Link>
        </li>
      )}
    </ul>
  );
};

export default NavbarLinks;
