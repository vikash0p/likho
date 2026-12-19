'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { MOBILE_NAV_ITEMS_NOT_LOGIN, NAV_ITEMS } from '@/src/constant/navbar.constant';
import { useNavigationHook } from '@/src/store/hooks';
import { useUser } from '@/src/store/redux-toolkit/hooks';

const MobileNavbar = () => {
  const { pathname } = useNavigationHook();
  const { isAuthenticated } = useUser();
  const navItems = isAuthenticated ? NAV_ITEMS : MOBILE_NAV_ITEMS_NOT_LOGIN;

  return (
    <nav
      aria-label='Mobile navigation'
      className='fixed inset-x-0 bottom-0 z-50 border-t border-border/70 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(20,20,40,0.08)] backdrop-blur-xl lg:hidden'>
      <ul className='mx-auto flex max-w-lg items-stretch justify-around px-2 pt-1.5'>
        {navItems.map(({ name, path, mobileIcon: Icon, isPrimary }) => {
          const isActive = pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));

          return (
            <li key={path} className='flex flex-1 justify-center'>
              <Link
                href={path}
                aria-label={name}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'group flex min-h-14 min-w-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                  isPrimary && 'font-semibold',
                )}>
                <span
                  className={cn(
                    'flex h-8 w-10 items-center justify-center rounded-xl transition-all',
                    isPrimary
                      ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20'
                      : isActive
                        ? 'bg-primary/10'
                        : 'group-hover:bg-accent',
                  )}>
                  <Icon aria-hidden='true' size={20} strokeWidth={isActive ? 2.5 : 2} />
                </span>
                <span>{name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileNavbar;
