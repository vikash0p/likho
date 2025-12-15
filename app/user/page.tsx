'use client';
import { Button } from '@/components/ui/button';
import DeleteUser from "@/components/user/DeleteUser";
import EditUserDialog from "@/components/user/EditUserDialog";
import { ModeToggle } from '@/components/user/ModeToggle';
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { useLogoutUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { clearUser } from '@/src/store/redux-toolkit/slices/userSlice';
import { useTheme } from 'next-themes';
import Link from "next/link";
import { useRouter } from 'next/navigation';

const User = () => {
  const { theme,  systemTheme } = useTheme();
  const { showToast, hideToast } = useAppToast();
  const router = useRouter();
  const { user, error, isLoading,isAuthenticated } = useAppSelector(state => state.user);

  const currentTheme = theme === 'system' ? systemTheme : theme;

  const [logoutUser] = useLogoutUserMutation();

  const logoutHandler = async () => {
    await logoutUser().unwrap();
    clearUser();
    showToast('Logout User successfully', 'success');
    router.push('/login');
  };

  return (
    <div className='p-4 space-y-4'>
      <p className='text-xl font-semibold'>User Page</p>

      {/* Show current theme */}
      <p className='text-sm opacity-80'>
        Current Theme: <strong>{currentTheme}</strong>
      </p>

      {/* Mode Toggle Button */}
      <ModeToggle />

      <p>{user?.user.name} </p>

      {isAuthenticated && (
        <div>
          <Button onClick={logoutHandler}>Logout user</Button>
          <EditUserDialog />
          <DeleteUser />
        </div>
      )}
    </div>
  );
};

export default User;
