'use client';

import { Button } from '@/components/ui/button';
import DeleteUser from '@/components/user/DeleteUser';
import EditUserDialog from '@/components/user/EditUserDialog';
import { ModeToggle } from '@/components/user/ModeToggle';

import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useLogoutUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useAppDispatch, useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { clearUser } from '@/src/store/redux-toolkit/slices/userSlice';

import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { resetApiState } from "@/src/store/redux-toolkit/api/baseApi";

const User = () => {
  const { theme, systemTheme } = useTheme();
  const { showToast } = useAppToast();
  const router = useRouter();
  const dispatch=useAppDispatch();

  const { user, isAuthenticated } = useAppSelector(state => state.user);
  const [logoutUser] = useLogoutUserMutation();

  const currentTheme = theme === 'system' ? systemTheme : theme;

  const logoutHandler = async () => {
    await logoutUser().unwrap();
    dispatch(clearUser());
    dispatch(resetApiState())
    showToast('Logged out successfully', 'success');
    router.push('/login');
  };

  return (
    <div className='min-h-screen p-6 bg-background'>
      <div className='mx-auto max-w-7xl'>
        <h1 className='text-2xl font-semibold mb-6'>Account Settings</h1>

        <Tabs defaultValue='profile' className='flex flex-col md:flex-row gap-6'>
          <TabsList className='md:w-56 min-h-fit  flex md:flex-col gap-1 p-2'>
            {['profile', 'theme', 'security'].map(tab => (
              <TabsTrigger key={tab} value={tab} className="h-fit px-10  ">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Content Area */}
          <div className='flex-1 rounded-lg border p-6 bg-card'>
            <TabsContent value='profile' className='space-y-4'>
              <h2 className='text-lg font-medium'>Profile</h2>
              <p className='text-sm text-muted-foreground'>Manage your personal information.</p>

              <div className='space-y-2'>
                <p>
                  <span className='font-medium'>Name:</span> {user?.user.name}
                </p>
              </div>

              <EditUserDialog />
            </TabsContent>

            <TabsContent value='theme' className='space-y-4'>
              <h2 className='text-lg font-medium'>Theme Preferences</h2>
              <p className='text-sm text-muted-foreground'>Customize how the application looks.</p>

              <div className='flex items-center justify-between'>
                <span className='text-sm'>
                  Current Theme: <strong className='capitalize'>{currentTheme}</strong>
                </span>
                <ModeToggle />
              </div>
            </TabsContent>

            <TabsContent value='security' className='space-y-4'>
              <h2 className='text-lg font-medium text-destructive'>Security</h2>
              <p className='text-sm text-muted-foreground'>Manage account security and access.</p>

              <div className='flex flex-wrap gap-3'>
                <Button onClick={logoutHandler} variant='outline'>
                  Logout
                </Button>
                <DeleteUser />
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default User;
