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
      <div className='inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 text-primary'>
        <Sparkles className='w-4 h-4' />
        <span className='text-sm font-medium'>Introducing Notes 2.0</span>
      </div>

      <h1 className='mb-6 text-3xl font-bold md:text-5xl xl:text-6xl'>
        Organize Your
        <span className='block text-transparent bg-clip-text bg-linear-to-r from-primary to-purple-600'>Thoughts & Ideas</span>
      </h1>

      <p className='max-w-2xl mb-8 md:text-xl text-muted-foreground'>
        A modern, intuitive notes app to capture and organize your ideas in one beautiful workspace.
      </p>

      <div className='grid grid-cols-1 gap-4 mb-10 sm:grid-cols-2'>
        {[
          { icon: CheckCircle, text: 'Sync across all devices', color: 'primary' },
          { icon: Users, text: 'Real-time collaboration', color: 'purple' },
          { icon: Shield, text: 'End-to-end encryption', color: 'green' },
          { icon: Zap, text: 'Lightning fast search', color: 'yellow' },
        ].map(({ icon: Icon, text, color }) => (
          <div key={text} className='flex items-center gap-3'>
            <Card className={`p-2 rounded-lg bg-${color}-500/10`}>
              <Icon className={`w-5 h-5 text-${color}-500`} />
            </Card>
            <span>{text}</span>
          </div>
        ))}
      </div>

      <div className='flex flex-col gap-4 sm:flex-row group'>
        <Button size='lg' className={`flex items-center gap-2 px-6 text-white ${isAuthenticated ? 'bg-linear-to-r from-primary to-purple-600' : 'bg-red-500'}`}>
          <Link href={isAuthenticated ? '/notes/add' : '/login'} className='flex items-center gap-2'>
            <span>{isAuthenticated ? 'Start Taking Notes Free' : 'Login to Start'}</span>
            <ArrowRight className='h-7 w-7 transition-transform group-hover:translate-x-1' />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default memo(HomeRight);
