'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {  ArrowRight, } from 'lucide-react';
import useNavigationHook from '@/src/store/hooks/useNavigationHook';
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
      <p className='mt-4 max-w-md text-base leading-relaxed text-muted-foreground'>
        Sign in or create a free account to securely save your notes, sync them across devices, and access everything anytime, anywhere.
      </p>

      <div className='mt-10 flex w-full max-w-sm flex-col gap-4 sm:flex-row'>
        <Button
          size='lg'
          className='group w-full gap-2 text-base shadow-md hover:shadow-lg transition-all'
          onClick={() =>{
            navigate('/login');
            router.refresh();

          }}
          aria-label='Login to your account'>
          Login
          <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
        </Button>
      </div>
    </main>
  );
};

export default UserNotFound;
