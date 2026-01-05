'use client';

import { Palette } from '@/src/assets/icons';

interface ThemeHeaderProps {
  currentTheme?: string;
}

const ThemeHeader = ({ currentTheme }: ThemeHeaderProps) => {
  return (
    <div className='flex items-center justify-between'>
      <div>
        <h3 className='flex items-center gap-2 text-lg font-semibold'>
          <Palette className='w-5 h-5' />
          Theme Preferences
        </h3>
        <p className='mt-1 text-sm text-muted-foreground'>
          Customize how the application looks. Current theme: <span className='font-medium capitalize'>{currentTheme}</span>
        </p>
      </div>

      <div className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent'>
        <div className={`h-2 w-2 rounded-full ${currentTheme === 'light' ? 'bg-violet-500' : currentTheme === 'dark' ? 'bg-black' : 'bg-gray-500'}`} />
        <span className='text-sm font-medium capitalize'>{currentTheme}</span>
      </div>
    </div>
  );
};

export default ThemeHeader;
