'use client';

import { Button } from '@/components/ui/button';
import { LogOut } from '@/src/assets/icons';
import { useNavigationHook } from "@/src/store/hooks";
import { useAppToast } from '@/src/store/hooks/useAppToast';
import { resetState } from '@/src/store/redux-toolkit/api/baseApi';
import { useLogoutUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useAppDispatch } from '@/src/store/redux-toolkit/hooks';
import { clearUser } from '@/src/store/redux-toolkit/slices/userSlice';


const LogoutUser = () => {

  const {router}=useNavigationHook();
  const dispatch = useAppDispatch();
  const { showToast } = useAppToast();
  const [logoutUser, { isLoading }] = useLogoutUserMutation();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
      dispatch(clearUser());
      dispatch(resetState());
      showToast('Logged out successfully', 'success');
      router.refresh();
      router.replace('/login');
    } catch (error) {
      console.log("🚀 ~ LogoutUser.tsx:27 ~ error:", error);
      showToast('Logout failed. Please try again.', 'error');
    }
  };

  return (
    <Button onClick={handleLogout} disabled={isLoading}>
    <LogOut />  {isLoading ? 'Logging out...' : 'Logout'}
    </Button>
  );
};

export default LogoutUser;
