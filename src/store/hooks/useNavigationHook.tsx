'use client';

import { usePathname, useRouter,  } from 'next/navigation';

export const useNavigationHook = () => {
  const pathname = usePathname();
  const router = useRouter();

  const navigate = (href: string) => {
    router.push(href);
  };

  const replace = (href: string) => {
    router.replace(href);
  };

  const back = () => {
    router.back();
  };


  return {
    pathname,
    router,
    navigate,
    replace,
    back,

  };
};

export default useNavigationHook;
