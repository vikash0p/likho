'use client';

import { Card, CardContent } from '@/components/ui/card';

const ThemeTipsCard = () => {
  return (
    <Card>
      <CardContent className='pt-6'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          <div>
            <h4 className='mb-2 font-semibold text-violet-700 dark:text-violet-300'>💡 Pro Tips</h4>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li>• Light mode improves contrast</li>
              <li>• Dark mode saves battery on OLED</li>
              <li>• System mode auto-switches</li>
            </ul>
          </div>

          <div>
            <h4 className='mb-2 font-semibold text-violet-700 dark:text-violet-300'>🎨 Color Palette</h4>
            <div className='flex gap-4'>
              <ColorDot label='Violet' className='bg-violet-500' />
              <ColorDot label='Black' className='bg-black' />
              <ColorDot label='System' className='bg-muted' />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ColorDot = ({ label, className }: { label: string; className: string }) => (
  <div className='flex flex-col items-center'>
    <div className={`w-8 h-8 rounded-full ${className}`} />
    <span className='mt-1 text-xs'>{label}</span>
  </div>
);

export default ThemeTipsCard;
