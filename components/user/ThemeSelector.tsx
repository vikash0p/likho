'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, Monitor, Check, Palette } from '@/src/assets/icons';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';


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

  const themeOptions = [
    {
      id: 'light',
      label: 'Light',
      description: 'Violet-inspired light theme',
      icon: <Sun className='w-5 h-5' />,
      gradient: 'from-violet-50 to-white border-violet-200',
      previewBg: 'bg-gradient-to-br from-violet-100 via-white to-violet-50',
      previewElements: 'bg-white shadow-sm',
      color: 'violet-500',
      iconBg: 'bg-violet-500',
    },
    {
      id: 'dark',
      label: 'Dark',
      description: 'True black dark theme',
      icon: <Moon className='w-5 h-5' />,
      gradient: 'from-black to-gray-900 border-gray-800',
      previewBg: 'bg-gradient-to-br from-black via-gray-900 to-gray-950',
      previewElements: 'bg-gray-900 shadow-lg',
      color: 'black',
      iconBg: 'bg-gray-800',
    },
    {
      id: 'system',
      label: 'System',
      description: 'Follows your device settings',
      icon: <Monitor className='w-5 h-5' />,
      gradient: 'from-gray-100 to-gray-50 border-gray-300',
      previewBg: 'bg-gradient-to-br from-gray-100 via-gray-50 to-blue-100',
      previewElements: 'bg-white shadow',
      color: 'gray-500',
      iconBg: 'bg-gray-500',
    },
  ];

  return (
    <div className='space-y-6'>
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

      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {themeOptions.map(option => {
          const isActive = theme === option.id;

          return (
            <button
              key={option.id}
              onClick={() => setTheme(option.id)}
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

              {/* Theme Preview */}
              <div className={cn('rounded-lg p-3 border', option.previewBg, option.id === 'dark' ? 'border-gray-800' : 'border-border')}>
                <div className='space-y-2'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                      <div
                        className={cn('h-3 w-3 rounded-full', option.id === 'light' ? 'bg-violet-400' : option.id === 'dark' ? 'bg-gray-700' : 'bg-gray-400')}
                      />
                      <div className={cn('h-2 w-16 rounded', option.previewElements)} />
                    </div>
                    <div className={cn('h-2 w-8 rounded', option.previewElements)} />
                  </div>

                  <div className='space-y-1.5'>
                    <div className={cn('h-2 w-full rounded', option.previewElements)} />
                    <div className={cn('h-2 w-3/4 rounded', option.previewElements)} />
                    <div className={cn('h-2 w-1/2 rounded', option.previewElements)} />
                  </div>

                  <div className='flex gap-2 pt-2'>
                    <div className={cn('h-6 flex-1 rounded', option.id === 'light' ? 'bg-violet-200' : option.id === 'dark' ? 'bg-gray-800' : 'bg-gray-200')} />
                    <div className={cn('h-6 w-16 rounded', option.id === 'light' ? 'bg-violet-100' : option.id === 'dark' ? 'bg-gray-700' : 'bg-gray-300')} />
                  </div>
                </div>
              </div>

              <div className='flex items-center justify-between mt-4'>
                <span className='text-sm font-medium'>{isActive ? 'Active' : 'Switch to this theme'}</span>
                <Button
                  size='sm'
                  variant={isActive ? 'default' : 'outline'}
                  className={cn(
                    'h-8 px-3',
                    isActive && 'pointer-events-none',
                    option.id === 'light' && isActive && 'bg-violet-500 hover:bg-violet-600',
                    option.id === 'dark' && isActive && 'bg-black hover:bg-gray-900',
                  )}>
                  {isActive ? 'Selected' : 'Select'}
                </Button>
              </div>
            </button>
          );
        })}
      </div>

      {/* Theme Information Card */}
      <Card className='border-border'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-sm font-medium'>Theme Information</CardTitle>
          <CardDescription>Learn more about theme settings</CardDescription>
        </CardHeader>
        <CardContent className='space-y-3'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
            <div className='space-y-2'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 rounded-full bg-violet-500' />
                <span className='text-sm font-medium'>Light Mode</span>
              </div>
              <p className='text-xs text-muted-foreground'>Violet-inspired theme for daytime use and well-lit environments</p>
            </div>

            <div className='space-y-2'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 bg-black rounded-full' />
                <span className='text-sm font-medium'>Dark Mode</span>
              </div>
              <p className='text-xs text-muted-foreground'>True black theme that reduces eye strain and saves battery on OLED screens</p>
            </div>

            <div className='space-y-2'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 bg-gray-500 rounded-full' />
                <span className='text-sm font-medium'>Auto Switch</span>
              </div>
              <p className='text-xs text-muted-foreground'>Automatically switches based on system preferences</p>
            </div>
          </div>

          <div className='pt-4 border-t'>
            <div className='flex items-center justify-between text-sm'>
              <span className='text-muted-foreground'>Theme will be saved across sessions</span>
              <Button variant='ghost' size='sm' onClick={() => setTheme('system')} className='text-xs'>
                Reset to System Default
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Theme Tips */}
      <Card className='border-violet-200 bg-violet-50 dark:bg-gray-900 dark:border-gray-800'>
        <CardContent className='pt-6'>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <div>
              <h4 className='mb-2 font-semibold text-violet-700 dark:text-violet-300'>💡 Pro Tips</h4>
              <ul className='space-y-2 text-sm'>
                <li className='flex items-start gap-2'>
                  <span className='text-violet-500'>•</span>
                  <span className='text-muted-foreground'>
                    <span className='font-medium'>Light mode</span> uses violet accents for better contrast
                  </span>
                </li>
                <li className='flex items-start gap-2'>
                  <span className='text-violet-500'>•</span>
                  <span className='text-muted-foreground'>
                    <span className='font-medium'>Dark mode</span> uses true black for OLED display optimization
                  </span>
                </li>
                <li className='flex items-start gap-2'>
                  <span className='text-violet-500'>•</span>
                  <span className='text-muted-foreground'>
                    <span className='font-medium'>System mode</span> automatically switches at sunrise/sunset
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='mb-2 font-semibold text-violet-700 dark:text-violet-300'>🎨 Color Palette</h4>
              <div className='flex items-center gap-3'>
                <div className='flex flex-col items-center'>
                  <div className='w-8 h-8 mb-1 rounded-full bg-violet-500' />
                  <span className='text-xs'>Violet</span>
                </div>
                <div className='flex flex-col items-center'>
                  <div className='w-8 h-8 mb-1 bg-black rounded-full' />
                  <span className='text-xs'>Black</span>
                </div>
                <div className='flex flex-col items-center'>
                  <div className='w-8 h-8 mb-1 bg-gray-500 rounded-full' />
                  <span className='text-xs'>System</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThemeSelector;
