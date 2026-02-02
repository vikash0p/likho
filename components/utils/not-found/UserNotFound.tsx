'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {  ArrowRight, } from '@/src/assets/icons';
import {useNavigationHook} from '@/src/store/hooks';
import { cn } from '@/lib/utils';

const UserNotFound = () => {

  const { navigate,router } = useNavigationHook();

  return (
    <main
      aria-labelledby='auth-required-title'
      className={cn('relative flex min-h-[85vh] flex-col items-center justify-center', 'px-4 text-center overflow-hidden animate-fade-in')}>
      <div className='relative mb-8 w-96 h-72'>
        <Image
          src='/images/not-found.svg'
          alt='User authentication required'
          fill
          priority
          className='mx-auto w-96 h-full drop-shadow-lg transition-transform duration-300 hover:scale-[1.04]'
        />
      </div>

      <h1 id='auth-required-title' className='max-w-xl text-3xl font-bold tracking-tight sm:text-4xl '>
        Login required to access your notes
      </h1>
      <p className='max-w-md mt-4 text-base leading-relaxed text-muted-foreground'>
        Sign in or create a free account to securely save your notes, sync them across devices, and access everything anytime, anywhere.
      </p>

      <div className='flex flex-col w-full max-w-sm gap-4 mt-10 sm:flex-row'>
        <Button
          size='lg'
          className='w-full gap-2 text-base transition-all shadow-md group hover:shadow-lg'
          onClick={() =>{
            navigate('/login');
            router.refresh();

          }}
          aria-label='Login to your account'>
          Login
          <ArrowRight className='w-4 h-4 transition-transform group-hover:translate-x-1' />
        </Button>
      </div>
    </main>
  );
};

export default UserNotFound;
