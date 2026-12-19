'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState, memo } from 'react';

import ThemeHeader from '../../theme/ThemeHeader';
import ThemeInformationCard from '../../theme/ThemeInformationCard';
import ThemeOptionsGrid from '../../theme/ThemeOptionsGrid';
import ThemeTipsCard from '../../theme/ThemeTipsCard';

const ThemeSelector = () => {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const currentTheme = theme === 'system' ? systemTheme : theme;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className='space-y-6'>
        <div className='w-32 h-10 rounded bg-muted animate-pulse' />
        <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
          {[1, 2, 3].map(i => (
            <div key={i} className='h-[200px] bg-muted rounded-lg animate-pulse' />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <ThemeHeader currentTheme={currentTheme} />

      <ThemeOptionsGrid activeTheme={theme} onThemeChange={setTheme} />

      <ThemeInformationCard onResetToSystem={() => setTheme('system')} />

      <ThemeTipsCard />
    </div>
  );
};

export default memo(ThemeSelector);
