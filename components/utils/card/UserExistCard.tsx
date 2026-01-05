'use client';

import Link from 'next/link';

import { ArrowRight, Calendar, CheckCircle, Mail, Shield, User } from '@/src/assets/icons';

import { useUser } from '@/src/store/redux-toolkit/hooks';
import { getInitials } from '@/src/utils';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';


const UserExistCard = () => {
  const { user, isAuthenticated, isLoading } = useUser();

  if (isLoading) {
    return (
      <Card className='w-full max-w-md p-4 mx-auto'>
        <CardHeader className='flex-row items-center gap-3 space-y-0'>
          <Skeleton className='rounded-full h-14 w-14' />
          <div className='flex-1 space-y-2'>
            <Skeleton className='w-40 h-4' />
            <Skeleton className='h-3 w-28' />
          </div>
        </CardHeader>
        <CardContent className='space-y-3'>
          <Skeleton className='w-full h-4' />
          <Skeleton className='w-3/4 h-4' />
        </CardContent>
        <CardFooter>
          <Skeleton className='w-full h-11' />
        </CardFooter>
      </Card>
    );
  }

  if (!isAuthenticated || !user) return null;

  const name = user.user.name ?? 'User';
  const email = user.user.email ?? '';
  const initials = getInitials(name);

  return (
    <Card className='relative w-full max-w-md mx-auto overflow-hidden transition-shadow border shadow-md hover:shadow-xl'>

      <div className='flex justify-center mt-6'>
        <div className='flex items-center justify-center w-20 h-20 text-2xl font-semibold rounded-full sm:h-24 sm:w-24 bg-primary/10 text-primary sm:text-3xl'>
          {initials}
        </div>
      </div>

      <CardHeader className='pb-3 text-center'>
        <div className='flex flex-col items-center gap-2'>
          <CardTitle className='max-w-full text-lg font-bold truncate sm:text-xl'>{name}</CardTitle>

          <Badge className='flex items-center gap-1 text-green-700 border-green-200 bg-green-50'>
            <CheckCircle className='w-3 h-3' />
            Active
          </Badge>

          <CardDescription className='flex items-center gap-1 text-sm'>
            <Shield className='h-3.5 w-3.5' />
            Authenticated User
          </CardDescription>
        </div>
      </CardHeader>

      <Separator />

      <CardContent className='pt-4 space-y-4'>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <div className='space-y-1'>
            <div className='flex items-center gap-2 text-sm text-muted-foreground'>
              <Mail className='w-4 h-4' />
              Email
            </div>
            <p className='text-sm font-medium truncate' title={email}>
              {email}
            </p>
          </div>

          <div className='space-y-1'>
            <div className='flex items-center gap-2 text-sm text-muted-foreground'>
              <Calendar className='w-4 h-4' />
              Status
            </div>
            <p className='text-sm font-medium'>Active</p>
          </div>
        </div>

        <div className='space-y-2'>
          <h4 className='text-sm font-semibold'>Quick Actions</h4>
          <Link href='/user' replace>
            <Button variant='outline' size='sm' className='w-full h-10'>
              <User className='w-4 h-4 mr-2' />
              View Profile
            </Button>
          </Link>
        </div>
      </CardContent>

      <CardFooter className='pt-2'>
        <Link href='/notes' className='w-full' replace >
          <Button size='lg' className='flex items-center w-full gap-2 h-11'>
            Go to Notes
            <ArrowRight className='w-4 h-4' />
          </Button>
        </Link>
      </CardFooter>

      <CheckCircle className='absolute pointer-events-none -top-6 -right-6 h-28 w-28 text-primary/10' />
    </Card>
  );
};

export default UserExistCard;
