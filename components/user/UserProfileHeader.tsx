'use client';

import { CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, CheckCircle } from '@/src/assets/icons';
import EditUserDialog from './EditUserDialog';
import { getInitials } from '@/src/utils/getInitials';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

type UserProfileHeaderProps = {
  name: string;
  email: string;
};

const UserProfileHeader = ({ name, email }: UserProfileHeaderProps) => {
  const initials = getInitials(name);

  return (
    <CardHeader className='flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 pb-6'>
      {/* Avatar */}
      <div className='relative'>
        <Avatar className='h-28 w-28 md:h-32 md:w-32 ring-4 ring-primary/10'>
          <AvatarFallback className='bg-primary text-primary-foreground text-4xl font-bold'>{initials}</AvatarFallback>
        </Avatar>

        <div className='absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-full'>
          <CheckCircle className='h-5 w-5' />
        </div>
      </div>

      {/* User Info */}
      <div className='flex-1 text-center md:text-left space-y-3'>
        <div>
          <h2 className='text-2xl md:text-3xl font-bold tracking-tight'>{name}</h2>
          <p className='text-muted-foreground flex items-center justify-center md:justify-start gap-2 mt-1'>
            <Mail className='h-4 w-4' />
            {email}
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
  );
};

export default UserProfileHeader;
