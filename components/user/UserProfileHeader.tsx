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
    <CardHeader className='flex flex-col items-center gap-6 pb-6 md:flex-row md:items-start md:gap-10'>
      {/* Avatar */}
      <div className='relative'>
        <Avatar className='h-28 w-28 md:h-32 md:w-32 ring-4 ring-primary/10'>
          <AvatarFallback className='text-4xl font-bold bg-primary text-primary-foreground'>{initials}</AvatarFallback>
        </Avatar>

        <div className='absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-full'>
          <CheckCircle className='w-5 h-5' />
        </div>
      </div>

      {/* User Info */}
      <div className='flex-1 space-y-3 text-center md:text-left'>
        <div>
          <h2 className='text-2xl font-bold tracking-tight md:text-3xl'>{name}</h2>
          <p className='flex items-center justify-center gap-2 mt-1 text-muted-foreground md:justify-start'>
            <Mail className='w-4 h-4' />
            {email}
          </p>
        </div>

        <div className='flex flex-wrap justify-center gap-2 md:justify-start'>
          <Badge className='px-3 py-1 text-green-800 bg-green-100 border-green-200 hover:bg-green-100'>
            <CheckCircle className='w-3 h-3 mr-1' /> Active
          </Badge>
        </div>
      </div>

      {/* Actions */}
      <div className='flex flex-col self-center gap-3 md:self-start sm:flex-row'>
        <EditUserDialog />
      </div>
    </CardHeader>
  );
};

export default UserProfileHeader;
