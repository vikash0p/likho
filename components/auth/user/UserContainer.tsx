'use client';

import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft } from '@/src/assets/icons';
import { TABS } from '@/src/constant/navbar.constant';
import ThemeSelector from './ThemeSelector';
import UserProfile from './UserProfile';
import { memo } from 'react';

const UserContainer = () => {
  return (
    <div className='min-h-screen bg-background'>
      <div className='mx-auto max-w-7xl'>
        <Link href='/notes' className='flex pb-4 mt-6 ml-6 font-medium text-primary'>
          <ArrowLeft /> <span className='ml-2'>Back to Notes</span>
        </Link>
        <Tabs defaultValue='profile' className='flex flex-col gap-6 lg:flex-row'>
          <TabsList className='flex flex-row gap-1 p-2 lg:w-56 min-h-fit lg:flex-col'>
            {TABS.map(tab => (
              <TabsTrigger key={tab.id} value={tab.id} className='px-6 cursor-pointer h-fit md:px-10 '>
                <div className='flex items-center gap-3'>
                  {tab.icon}
                  <span className='font-xs md:font-medium'>{tab.label}</span>
                </div>{' '}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className='flex-1 p-6 border rounded-lg bg-card'>
            <TabsContent value='profile' className='space-y-4'>
              <UserProfile />
            </TabsContent>

            <TabsContent value='theme' className='space-y-4'>
              <ThemeSelector />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default memo(UserContainer);
