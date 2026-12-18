'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check } from '@/src/assets/icons';
import { THEME_OPTIONS } from '@/src/constant/theme.constant';

interface ThemeOptionsGridProps {
  activeTheme?: string;
  onThemeChange: (theme: string) => void;
}

const ThemeOptionsGrid = ({ activeTheme, onThemeChange }: ThemeOptionsGridProps) => {
  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
      {THEME_OPTIONS.map(option => {
        const isActive = activeTheme === option.id;

        return (
          <div
            key={option.id}
            onClick={() => onThemeChange(option.id)}
            className={cn(
              'relative rounded-xl border-2 p-4 text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
              isActive ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'border-muted hover:border-primary/50',
              option.gradient,
            )}>
            {isActive && (
              <div className='absolute z-10 -top-2 -right-2'>
                <div className='relative'>
                  <div className='absolute inset-0 rounded-full animate-ping bg-primary' />
                  <div className='relative flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground'>
                    <Check className='w-3 h-3' />
                  </div>
                </div>
              </div>
            )}

            <div className='flex items-center gap-3 mb-4'>
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full',
                  isActive ? 'bg-primary text-primary-foreground' : 'bg-background',
                  option.id === 'light' && isActive && 'bg-violet-500',
                  option.id === 'dark' && isActive && 'bg-black',
                )}>
                {option.icon}
              </div>
              <div>
                <h4 className='font-semibold'>{option.label}</h4>
                <p className='text-xs text-muted-foreground'>{option.description}</p>
              </div>
            </div>

            {/* Preview */}
            <div className={cn('rounded-lg p-3 border', option.previewBg)}>
              <div className='space-y-2'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <div className='w-3 h-3 rounded-full bg-muted' />
                    <div className={cn('h-2 w-16 rounded', option.previewElements)} />
                  </div>
                  <div className={cn('h-2 w-8 rounded', option.previewElements)} />
                </div>

                <div className='space-y-1.5'>
                  <div className={cn('h-2 w-full rounded', option.previewElements)} />
                  <div className={cn('h-2 w-3/4 rounded', option.previewElements)} />
                  <div className={cn('h-2 w-1/2 rounded', option.previewElements)} />
                </div>
              </div>
            </div>

            <div className='flex items-center justify-between mt-4'>
              <span className='text-sm font-medium'>{isActive ? 'Active' : 'Switch to this theme'}</span>
              <Button size='sm' variant={isActive ? 'default' : 'outline'} className={cn('h-8 px-3', isActive && 'pointer-events-none')}>
                {isActive ? 'Selected' : 'Select'}
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ThemeOptionsGrid;
