'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ThemeInformationCardProps {
  onResetToSystem: () => void;
}

const ThemeInformationCard = ({ onResetToSystem }: ThemeInformationCardProps) => {
  return (
    <Card>
      <CardHeader className='pb-3'>
        <CardTitle className='text-sm font-medium'>Theme Information</CardTitle>
        <CardDescription>Learn more about theme settings</CardDescription>
      </CardHeader>

      <CardContent className='space-y-4'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
          <InfoItem title='Light Mode' color='bg-violet-500'>
            Violet-inspired theme for daytime use
          </InfoItem>

          <InfoItem title='Dark Mode' color='bg-black'>
            Reduces eye strain and saves battery
          </InfoItem>

          <InfoItem title='System Mode' color='bg-muted'>
            Follows your system preference
          </InfoItem>
        </div>

        <div className='flex items-center justify-between pt-4 text-sm border-t'>
          <span className='text-muted-foreground'>Theme is saved across sessions</span>
          <Button variant='outline' size='sm' onClick={onResetToSystem}>
            Reset to System
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const InfoItem = ({ title, color, children }: { title: string; color: string; children: React.ReactNode }) => (
  <div className='space-y-2'>
    <div className='flex items-center gap-2'>
      <div className={`w-3 h-3 rounded-full ${color}`} />
      <span className='text-sm font-medium'>{title}</span>
    </div>
    <p className='text-xs text-muted-foreground'>{children}</p>
  </div>
);

export default ThemeInformationCard;
