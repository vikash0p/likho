'use client';
import Link from 'next/link';
import { NAV_ITEMS } from '@/src/constant/navbar.constant';
import useNavigationHook from "@/src/store/hooks/useNavigationHook";


const MobileNavbar = () => {
  const { pathname } = useNavigationHook();

  return (
    <nav className=' fixed bottom-0 left-0 right-0 z-50 bg-background lg:hidden' aria-label='Mobile navigation'>
      <ul className='flex items-center justify-around py-2'>
        {NAV_ITEMS.map(({ name, path, icon: Icon, isPrimary }) => {
          const isActive = pathname === path;
          return (
            <li key={name}>
              <Link
                href={path}
                className=' flex flex-col items-center gap-1 text-xs font-medium transition-colors '
                aria-current={isActive ? 'page' : undefined}>
                <Icon
                  className={`
                    ${isPrimary ? 'text-6xl -mt-14 text-primary ' : 'text-2xl'}
                    ${isActive ? 'text-primary' : 'text-muted-foreground'}
                  `}
                />
                {!isPrimary && <span className={`${isActive ? 'text-primary' : 'text-muted-foreground'} text-[10px]`}>{name}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileNavbar;
