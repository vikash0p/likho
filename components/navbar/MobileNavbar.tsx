'use client';
import Link from 'next/link';
import { NAV_ITEMS, MOBILE_NAV_ITEMS_NOT_LOGIN } from '@/src/constant/navbar.constant';
import useNavigationHook from '@/src/store/hooks/useNavigationHook';
import { useUser } from '@/src/store/redux-toolkit/hooks';

const MobileNavbar = () => {
  const { pathname } = useNavigationHook();
  const { isAuthenticated } = useUser();

  const NAV = isAuthenticated ? NAV_ITEMS : MOBILE_NAV_ITEMS_NOT_LOGIN;

  return (
    <nav className='fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg  lg:hidden' aria-label='Mobile navigation'>
      <ul className='flex items-center justify-around  px-1'>
        {NAV.map(({ name, path, icon: Icon, isPrimary }) => {
          const isActive = pathname === path;

          if (isPrimary) {
            return (
              <li key={name} className='relative -top-7'>
                <Link href={path} className='flex flex-col items-center  group' aria-current={isActive ? 'page' : undefined}>
                  <div className='relative'>
                    <div
                      className={`
                      relative w-12 h-12 flex items-center justify-center
                      bg-linear-to-r from-primary to-primary/90
                      text-white rounded-full shadow-lg
                      transform transition-all duration-300
                      group-hover:scale-110 group-hover:shadow-xl
                      ${isActive ? 'scale-105 shadow-primary/30' : ''}
                    `}>
                      <Icon className='text-2xl' />
                    </div>
                  </div>
                </Link>
              </li>
            );
          }

          return (
            <li key={name}>
              <Link
                href={path}
                className='flex flex-col items-center [p] p-2 rounded-lg transition-all duration-300 group'
                aria-current={isActive ? 'page' : undefined}>
                <div
                  className={`
                  relative p-2 rounded-lg transition-all duration-300
                  ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground group-hover:bg-accent group-hover:text-foreground'}
                `}>
                  <Icon className='text-2xl' />
                </div>
                <span
                  className={`
                  text-[10px] font-medium transition-colors
                  ${isActive ? 'text-primary font-semibold' : 'text-muted-foreground'}
                `}>
                  {name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileNavbar;
