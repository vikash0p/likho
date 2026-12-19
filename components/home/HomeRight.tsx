'use client';
import Link from 'next/link';
import { memo } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Shield, Sparkles, Users, Zap } from '@/src/assets/icons';
import { useUser } from '@/src/store/redux-toolkit/hooks';

const HomeRight = () => {
  const { isAuthenticated } = useUser();

  return (
    <div className='w-full lg:w-1/2 lg:pl-8'>
      <div className='mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary'>
        <Sparkles className='w-4 h-4' />
        <span className='text-sm font-medium'>Introducing Notes 2.0</span>
      </div>

      <h1 className='mb-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl'>
        Organize Your
        <span className='block text-transparent bg-clip-text bg-linear-to-r from-primary to-purple-600'>Thoughts & Ideas</span>
      </h1>

      <p className='mb-8 max-w-2xl text-base leading-7 text-muted-foreground md:text-xl md:leading-8'>
        A modern, intuitive notes app to capture and organize your ideas in one beautiful workspace.
      </p>

      <div className='mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2'>
        {[
          { icon: CheckCircle, text: 'Keep important notes close', color: 'bg-primary/10 text-primary' },
          { icon: Users, text: 'Organize notes by folder', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-300' },
          { icon: Shield, text: 'Pin and favorite notes', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300' },
          { icon: Zap, text: 'Find ideas with search', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-300' },
        ].map(({ icon: Icon, text, color }) => (
          <div key={text} className='flex items-center gap-3'>
            <Card className={`rounded-xl border-0 p-2 shadow-none ${color}`}>
              <Icon className='h-5 w-5' />
            </Card>
            <span className='text-sm font-medium sm:text-base'>{text}</span>
          </div>
        ))}
      </div>

      <div className='group flex flex-col gap-4 sm:flex-row'>
        <Button asChild size='lg' className='h-12 gap-2 rounded-xl px-6 shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5'>
          <Link href={isAuthenticated ? '/notes/add' : '/register'}>
            <span>{isAuthenticated ? 'Write a new note' : 'Get started for free'}</span>
            <ArrowRight className='h-5 w-5 transition-transform group-hover:translate-x-1' />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default memo(HomeRight);
