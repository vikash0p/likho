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

  const isActive = (path: string) => pathname === path || (path === '/notes' && pathname.startsWith('/notes'));

  const name = getInitials(user?.user?.name);
  return (
    <ul className='hidden items-center gap-1 lg:flex'>
      {MENU.map(link => (
        <li key={link.path}>
          <Link
            href={link.path}
            aria-current={isActive(link.path) ? 'page' : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive(link.path) ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
            }`}>
            {link.name}
          </Link>
        </li>
      ))}

      {isAuthenticated && (
        <li>
          <Link href='/user' aria-label='Your profile' aria-current={isActive('/user') ? 'page' : undefined} className='ml-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>
            <Avatar className='h-9 w-9'>
              <AvatarFallback className='bg-secondary text-sm font-semibold text-secondary-foreground'>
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
