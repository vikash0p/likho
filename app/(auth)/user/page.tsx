import type { Metadata } from 'next';
import UserContainer from '@/components/container/UserContainer';

export const metadata: Metadata = {
  title: 'Profile | Likho',
  description: 'Manage your profile and note preferences.',
};


const UserPage = async () => {
  return <UserContainer />;
};

export default UserPage;
