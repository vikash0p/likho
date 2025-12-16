'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CalendarDays, Mail, Shield, Clock, CheckCircle, Settings, Bell, Key } from 'lucide-react';

import EditUserDialog from './EditUserDialog';
import LogoutUser from './LogoutUser';
import DeleteUser from './DeleteUser';

import { useAppSelector } from '@/src/store/redux-toolkit/hooks';

const UserProfile = () => {
  const { isAuthenticated, user } = useAppSelector(state => state.user);

  if (!isAuthenticated || !user) {
    return (
      <div className='w-full flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <div className='h-24 w-24 rounded-full bg-muted flex items-center justify-center'>
          <Shield className='h-12 w-12 text-muted-foreground' />
        </div>
        <div className='text-center space-y-2'>
          <h3 className='text-xl font-semibold'>No User Found</h3>
          <p className='text-muted-foreground'>Please sign in to view your profile</p>
          <Button asChild>
            <Link href='/login'>Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  const initials = user.user.name
    .split(' ')
    .map(v => v[0])
    .join('')
    .toUpperCase();



  // Mock data for additional features
  const stats = {
    profileCompletion: 85,
    accountAge: '3 months',
    lastLogin: '2 hours ago',
    verified: true,
  };

  return (
    <section className='w-full space-y-8'>
      {/* Header Card */}
      <Card className='w-full rounded-2xl shadow-sm border-primary/10'>
        <CardHeader className='flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 pb-6'>
          {/* Avatar Section */}
          <div className='relative'>
            <Avatar className='h-28 w-28 md:h-32 md:w-32 ring-4 ring-primary/10'>
              <AvatarFallback className='bg-primary text-primary-foreground text-4xl font-bold'>{initials}</AvatarFallback>
            </Avatar>
            {stats.verified && (
              <div className='absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-full'>
                <CheckCircle className='h-5 w-5' />
              </div>
            )}
          </div>

          {/* User Info */}
          <div className='flex-1 text-center md:text-left space-y-3'>
            <div>
              <h2 className='text-2xl md:text-3xl font-bold tracking-tight'>{user.user.name}</h2>
              <p className='text-muted-foreground flex items-center justify-center md:justify-start gap-2 mt-1'>
                <Mail className='h-4 w-4' />
                {user.user.email}
              </p>
            </div>

            <div className='flex flex-wrap justify-center md:justify-start gap-2'>
              <Badge className='px-3 py-1 bg-green-100 text-green-800 hover:bg-green-100 border-green-200'>
                <CheckCircle className='h-3 w-3 mr-1' /> Active
              </Badge>

            </div>
          </div>

          {/* Actions */}
          <div className='flex flex-col sm:flex-row gap-3 self-start'>
            <EditUserDialog />

          </div>
        </CardHeader>

        <Separator />

        <CardContent className='pt-6'>
          {/* Quick Stats */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
            <StatCard
              title='Profile Completion'
              value={`${stats.profileCompletion}%`}
              description='Complete your profile'
              icon={<CheckCircle className='h-5 w-5' />}
              color='text-green-600'>
              <Progress value={stats.profileCompletion} className='h-2 mt-2' />
            </StatCard>

            <StatCard
              title='Account Age'
              value={stats.accountAge}
              description='Active member since'
              icon={<Clock className='h-5 w-5' />}
              color='text-blue-600'
            />

            <StatCard title='Last Login' value={stats.lastLogin} description='Recently active' icon={<Key className='h-5 w-5' />} color='text-purple-600' />
          </div>

          <Separator />

          {/* Profile Details */}
          <div className='mt-6'>
            <h3 className='text-lg font-semibold mb-4 flex items-center gap-2'>
              <Settings className='h-5 w-5' />
              Profile Details
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
              <ProfileItem label='Full Name' value={user.user.name} icon={<span className='text-lg'>👤</span>} />
              <ProfileItem label='Email Address' value={user.user.email} icon={<Mail className='h-4 w-4' />} />
              <ProfileItem label='Account Status' value='Active' status='success' icon={<CheckCircle className='h-4 w-4' />} />
              <ProfileItem label='User ID' value={user.user._id?.substring(0, 8) || 'N/A'} copyable icon={<Key className='h-4 w-4' />} />
              <ProfileItem label='Notification' value='Enabled' status='info' icon={<Bell className='h-4 w-4' />} />
            </div>
          </div>

          <Separator className='my-6' />

          {/* Quick Actions */}
          <div className='space-y-4'>
            <h3 className='text-lg font-semibold'>Quick Actions</h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'>
              <Button variant='outline' className='justify-start gap-2 h-auto py-3'>
                <Bell className='h-4 w-4' />
                <div className='text-left'>
                  <p className='font-medium'>Notifications</p>
                  <p className='text-xs text-muted-foreground'>Manage alerts</p>
                </div>
              </Button>

              <Button variant='outline' className='justify-start gap-2 h-auto py-3'>
                <Shield className='h-4 w-4' />
                <div className='text-left'>
                  <p className='font-medium'>Privacy</p>
                  <p className='text-xs text-muted-foreground'>Security settings</p>
                </div>
              </Button>

              <Button variant='outline' className='justify-start gap-2 h-auto py-3'>
                <Settings className='h-4 w-4' />
                <div className='text-left'>
                  <p className='font-medium'>Preferences</p>
                  <p className='text-xs text-muted-foreground'>Customize experience</p>
                </div>
              </Button>

              <Button variant='outline' className='justify-start gap-2 h-auto py-3'>
                <Key className='h-4 w-4' />
                <div className='text-left'>
                  <p className='font-medium'>Password</p>
                  <p className='text-xs text-muted-foreground'>Change password</p>
                </div>
              </Button>
            </div>
          </div>

          <Separator className='my-6' />

          {/* Security Actions */}
          <div className='space-y-4'>
            <h3 className='text-lg font-semibold'>Security</h3>
            <div className='flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center'>
              <div className='space-y-1'>
                <p className='font-medium'>Account Management</p>
                <p className='text-sm text-muted-foreground'>Manage your account security and access</p>
              </div>
              <div className='flex flex-col sm:flex-row gap-3 w-full sm:w-auto'>
                <LogoutUser />
                <DeleteUser />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info Card */}
      <Card className='rounded-2xl shadow-sm'>
        <CardHeader>
          <CardTitle>Need Help?</CardTitle>
          <CardDescription>Get assistance with your account or profile settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <HelpCard title='Contact Support' description='Get help from our support team' link='/support' linkText='Contact Us' />
            <HelpCard title='FAQ' description='Find answers to common questions' link='/faq' linkText='View FAQs' />
            <HelpCard title='Documentation' description='Read our user guides' link='/docs' linkText='Read Docs' />
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

/* ---------------------------------- */

type ProfileItemProps = {
  label: string;
  value: string;
  icon?: React.ReactNode;
  status?: 'success' | 'warning' | 'error' | 'info';
  copyable?: boolean;
};

const ProfileItem = ({ label, value, icon, status, copyable = false }: ProfileItemProps) => {
  const statusColors = {
    success: 'text-green-600 bg-green-50 border-green-100',
    warning: 'text-amber-600 bg-amber-50 border-amber-100',
    error: 'text-red-600 bg-red-50 border-red-100',
    info: 'text-blue-600 bg-blue-50 border-blue-100',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
  };

  return (
    <div className={`rounded-xl border p-4 bg-background hover:bg-accent/50 transition-colors ${status ? statusColors[status] : ''}`}>
      <div className='flex items-center justify-between mb-2'>
        <div className='flex items-center gap-2'>
          {icon}
          <p className='text-xs font-medium text-muted-foreground'>{label}</p>
        </div>
        {copyable && (
          <Button variant='ghost' size='sm' className='h-6 px-2 text-xs' onClick={handleCopy}>
            Copy
          </Button>
        )}
      </div>
      <p className='font-medium text-base truncate'>{value}</p>
    </div>
  );
};

/* ---------------------------------- */

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  children?: React.ReactNode;
};

const StatCard = ({ title, value, description, icon, color, children }: StatCardProps) => (
  <Card className=' border'>
    <CardContent className='pt-6'>
      <div className='flex items-center justify-between mb-2'>
        <h4 className='font-medium text-sm text-muted-foreground'>{title}</h4>
        <div className={color}>{icon}</div>
      </div>
      <p className='text-2xl font-bold'>{value}</p>
      <p className='text-xs text-muted-foreground mt-1'>{description}</p>
      {children}
    </CardContent>
  </Card>
);

/* ---------------------------------- */

type HelpCardProps = {
  title: string;
  description: string;
  link: string;
  linkText: string;
};

const HelpCard = ({ title, description, link, linkText }: HelpCardProps) => (
  <Card className='border hover:border-primary/30 transition-colors'>
    <CardContent className='pt-6'>
      <h4 className='font-semibold mb-2'>{title}</h4>
      <p className='text-sm text-muted-foreground mb-4'>{description}</p>
      <Button variant='outline' size='sm' asChild>
        <Link href={link}>{linkText}</Link>
      </Button>
    </CardContent>
  </Card>
);

export default UserProfile;
