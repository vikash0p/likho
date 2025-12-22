'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Mail, CheckCircle, Settings, Bell, Key, User } from '@/src/assets/icons';
import LogoutUser from './LogoutUser';
import DeleteUser from './DeleteUser';
import { useAppSelector } from '@/src/store/redux-toolkit/hooks';
import UserNotFound from '../utils/not-found/UserNotFound';
import HelpCard from "./HelpCard";
import ProfileItem from "./ProfileItem";
import UserProfileHeader from "./UserProfileHeader";

const UserProfile = () => {

  const { isAuthenticated, user, } = useAppSelector(state => state.user);

  if (!isAuthenticated || !user) {
    return <UserNotFound />;
  }


  return (
    <section className='w-full space-y-8'>
      <Card className='w-full shadow-sm rounded-2xl border-primary/10'>
        <UserProfileHeader name={user.user.name} email={user.user.email} />
        <Separator />

        <CardContent className=''>
          <div className='mt-6'>
            <h3 className='flex items-center gap-2 mb-4 text-lg font-semibold'>
              <Settings className='w-5 h-5' />
              Profile Details
            </h3>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              <ProfileItem label='Full Name' value={user.user.name} icon={<User className='w-4 h-4' />} />
              <ProfileItem label='Email Address' value={user.user.email} icon={<Mail className='w-4 h-4' />} />
              <ProfileItem label='Account Status' value='Active' status='success' icon={<CheckCircle className='w-4 h-4' />} />
              <ProfileItem label='User ID' value={user.user._id?.substring(0, 8) || 'N/A'} copyable icon={<Key className='w-4 h-4' />} />
              <ProfileItem label='Notification' value='Enabled' status='info' icon={<Bell className='w-4 h-4' />} />
            </div>
          </div>
          <Separator className='my-6' />
          <div className='space-y-4'>
            <h3 className='text-lg font-semibold'>Security</h3>
            <div className='flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center'>
              <div className='space-y-1'>
                <p className='font-medium'>Account Management</p>
                <p className='text-sm text-muted-foreground'>Manage your account security and access</p>
              </div>
              <div className='flex flex-col w-full gap-3 sm:flex-row sm:w-auto'>
                <LogoutUser />
                <DeleteUser />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='shadow-sm rounded-2xl'>
        <CardHeader>
          <CardTitle>Need Help?</CardTitle>
          <CardDescription>Get assistance with your account or profile settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
            <HelpCard title='Contact Support' description='Get help from our support team' link='/support' linkText='Contact Us' />
            <HelpCard title='FAQ' description='Find answers to common questions' link='/faq' linkText='View FAQs' />
            <HelpCard title='Documentation' description='Read our user guides' link='/docs' linkText='Read Docs' />
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default UserProfile;
