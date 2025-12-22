import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield } from '@/src/assets/icons';

const UserNotFound = () => {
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
};

export default UserNotFound;
