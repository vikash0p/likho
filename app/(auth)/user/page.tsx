'use client';
import { TABS } from '@/src/constant/navbar.constant';
import UserProfile from '@/components/user/UserProfile';
import ThemeSelector from '@/components/user/ThemeSelector';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const UserPage = () => {
  return (
    <div className='min-h-screen bg-background'>
      <div className='mx-auto max-w-7xl'>
        <h1 className='mb-6 text-lg font-semibold md:text-2xl'>Account Settings</h1>
        <Tabs defaultValue='profile' className='flex flex-col gap-6 md:flex-row'>
          <TabsList className='flex flex-row gap-1 p-2 md:w-56 min-h-fit md:flex-col'>
            {TABS.map(tab => (
              <TabsTrigger key={tab.id} value={tab.id} className='px-6 cursor-pointer h-fit md:px-10 '>
                <div className='flex items-center gap-3'>
                  {tab.icon}
                  <span className='font-xs md:font-medium'>{tab.label}</span>
                </div>{' '}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Content Area */}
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

export default UserPage;
