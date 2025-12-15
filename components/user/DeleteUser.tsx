'use client';
import { useDeleteUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { Button } from '../ui/button';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useRouter } from "next/navigation";

const DeleteUser = () => {
  const [deleteUser, { isLoading }] = useDeleteUserMutation();
  const { showToast } = useAppToast();
  const router=useRouter();
  const deleteUserHandler = async () => {
    try {
      await deleteUser().unwrap();
      showToast('User delete Successfully!', 'success');
      router.replace('/register')
    } catch (error) {
      showToast('failed to delete user', 'error');
    }
  };
  return (
    <div>
      <Button onClick={deleteUserHandler} disabled={isLoading} variant='destructive'>
        Delete User
      </Button>
    </div>
  );
};

export default DeleteUser;
