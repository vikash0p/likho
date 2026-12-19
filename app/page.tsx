import type { Metadata } from 'next';

import HomeLeft from '@/components/home/HomeLeft';
import HomeRight from '@/components/home/HomeRight';

export const metadata: Metadata = {
  title: 'Likho',
  description: 'Write, organize, and manage notes quickly in a private space.',
};

const ModernNotesHero = () => {
  return (
    <div className='min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4 md:p-8'>
      <div className='w-full max-w-7xl mx-auto'>
        <div className='flex flex-col items-center gap-8 lg:flex-row lg:gap-12'>
          <HomeLeft />
          <HomeRight />
        </div>
      </div>
    </div>
  );
};

export default ModernNotesHero;
