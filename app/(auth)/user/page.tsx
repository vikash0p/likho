import UserContainer from '@/components/container/UserContainer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profile | Likho',
  description: 'Manage your profile and note preferences.',
};


const UserPage = async () => {
  return <UserContainer />;
};

export default UserPage;
