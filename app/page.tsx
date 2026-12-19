import type { Metadata } from 'next';

import HomeLeft from '@/components/home/HomeLeft';
import HomeRight from '@/components/home/HomeRight';

export const metadata: Metadata = {
  title: 'Likho',
  description: 'Write, organize, and manage notes quickly in a private space.',
};

const ModernNotesHero = () => {
  return (
    <main className='flex min-h-[calc(100svh-4.5rem)] items-center justify-center overflow-hidden px-5 py-10 sm:px-8 sm:py-12 lg:py-16'>
      <div className='mx-auto w-full max-w-7xl'>
        <div className='flex flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16'>
          <HomeLeft />
          <HomeRight />
        </div>
      </div>
    </main>
  );
};

export default ModernNotesHero;
