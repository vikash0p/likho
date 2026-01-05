'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Mail, CheckCircle, ArrowRight, Calendar, Shield } from 'lucide-react';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import Link from 'next/link';
import { getInitials } from '@/src/utils';

const UserExistCard = () => {
  const { user, isAuthenticated, isLoading } = useUser();

  /* -------------------- Loading -------------------- */
  if (isLoading) {
    return (
      <Card className='w-full max-w-md mx-auto p-4'>
        <CardHeader className='flex-row items-center gap-3 space-y-0'>
          <Skeleton className='h-14 w-14 rounded-full' />
          <div className='space-y-2 flex-1'>
            <Skeleton className='h-4 w-40' />
            <Skeleton className='h-3 w-28' />
          </div>
        </CardHeader>
        <CardContent className='space-y-3'>
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-3/4' />
        </CardContent>
        <CardFooter>
          <Skeleton className='h-11 w-full' />
        </CardFooter>
      </Card>
    );
  }

  if (!isAuthenticated || !user) return null;

  const name = user.user.name ?? 'User';
  const email = user.user.email ?? '';
  const initials = getInitials(name);

  /* -------------------- Card -------------------- */
  return (
    <Card className='relative w-full max-w-md mx-auto overflow-hidden border shadow-md hover:shadow-xl transition-shadow'>
      {/* Accent bar */}
      <div className='h-1.5 w-full bg-linear-to-r from-primary to-primary/60' />

      {/* Avatar */}
      <div className='flex justify-center mt-6'>
        <div className='h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center text-2xl sm:text-3xl'>
          {initials}
        </div>
      </div>

      {/* Header */}
      <CardHeader className='text-center pb-3'>
        <div className='flex flex-col items-center gap-2'>
          <CardTitle className='text-lg sm:text-xl font-bold truncate max-w-full'>{name}</CardTitle>

          <Badge className='bg-green-50 text-green-700 border-green-200 flex items-center gap-1'>
            <CheckCircle className='h-3 w-3' />
            Active
          </Badge>

          <CardDescription className='flex items-center gap-1 text-sm'>
            <Shield className='h-3.5 w-3.5' />
            Authenticated User
          </CardDescription>
        </div>
      </CardHeader>

      <Separator />

      {/* Content */}
      <CardContent className='space-y-4 pt-4'>
        {/* Info Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div className='space-y-1'>
            <div className='flex items-center gap-2 text-muted-foreground text-sm'>
              <Mail className='h-4 w-4' />
              Email
            </div>
            <p className='text-sm font-medium truncate' title={email}>
              {email}
            </p>
          </div>

          <div className='space-y-1'>
            <div className='flex items-center gap-2 text-muted-foreground text-sm'>
              <Calendar className='h-4 w-4' />
              Status
            </div>
            <p className='text-sm font-medium'>Active</p>
          </div>
        </div>

        {/* Actions */}
        <div className='space-y-2'>
          <h4 className='text-sm font-semibold'>Quick Actions</h4>
          <Link href='/user'>
            <Button variant='outline' size='sm' className='w-full h-10'>
              <User className='h-4 w-4 mr-2' />
              View Profile
            </Button>
          </Link>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className='pt-2'>
        <Link href='/notes' className='w-full'>
          <Button size='lg' className='w-full h-11 flex items-center gap-2'>
            Go to Notes
            <ArrowRight className='h-4 w-4' />
          </Button>
        </Link>
      </CardFooter>

      {/* Decorative icon */}
      <CheckCircle className='pointer-events-none absolute -top-6 -right-6 h-28 w-28 text-primary/10' />
    </Card>
  );
};

export default UserExistCard;
