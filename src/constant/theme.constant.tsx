import {  Monitor, Moon,  Sun } from '@/src/assets/icons';

export const THEME_OPTIONS = [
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
    description: 'Pure black theme',
    icon: <Moon className='w-5 h-5' />,
    gradient: 'from-black to-zinc-900 border-zinc-800',
    previewBg: 'bg-gradient-to-br from-black via-zinc-900 to-zinc-800',
    previewElements: 'bg-zinc-900 shadow',
    color: 'zinc-400',
    iconBg: 'bg-black',
  },
  {
    id: 'system',
    label: 'System',
    description: 'Follows your device settings',
    icon: <Monitor className='w-5 h-5' />,
    gradient: 'from-gray-100 to-gray-50 border-gray-300 dark:from-black dark:to-zinc-900 dark:border-zinc-800',
    previewBg: 'bg-gradient-to-br from-gray-100 via-gray-50 to-blue-100 dark:from-black dark:via-zinc-900 dark:to-zinc-800',
    previewElements: 'bg-white shadow dark:bg-zinc-900',
    color: 'gray-500',
    iconBg: 'bg-gray-500 dark:bg-black',
  },
];
