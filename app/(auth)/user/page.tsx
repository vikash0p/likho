'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import UserProfile from '@/components/user/UserProfile';
import ThemeSelector from '@/components/user/ThemeSelector';
import { User, Palette } from 'lucide-react';

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User className='h-4 w-4' /> },
  { id: 'theme', label: 'Theme', icon: <Palette className='h-4 w-4' /> },
];

const UserPage = () => {
  return (
    <div className='min-h-screen  bg-background'>
      <div className='mx-auto max-w-7xl'>
        <h1 className='text-lg md:text-2xl font-semibold mb-6'>Account Settings</h1>
        <Tabs defaultValue='profile' className='flex flex-col md:flex-row gap-6'>
          <TabsList className='md:w-56 min-h-fit  flex flex-row md:flex-col  gap-1 p-2'>
            {tabs.map(tab => (
              <TabsTrigger key={tab.id} value={tab.id} className='h-fit px-6 md:px-10 cursor-pointer  '>
                <div className='flex items-center gap-3'>
                  {tab.icon}
                  <span className='font-xs md:font-medium'>{tab.label}</span>
                </div>{' '}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Content Area */}
          <div className='flex-1 rounded-lg border p-6 bg-card'>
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

export default UserPage;
