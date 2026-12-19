'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useGetUserProfileQuery } from '@/src/store/redux-toolkit/api/userApi';
import { clearUser, setError, setLoading, setUser } from '@/src/store/redux-toolkit/slices/userSlice';

interface GlobalUserLoaderProps {
  children: React.ReactNode;
}

export const GlobalUserLoader: React.FC<GlobalUserLoaderProps> = ({ children }) => {
  const dispatch = useDispatch();

  const { data, isLoading, isError, error, isSuccess } = useGetUserProfileQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
    refetchOnFocus: true,
    skip: false,
  });

  useEffect(() => {
    dispatch(setLoading(isLoading));
  }, [isLoading, dispatch]);

  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setUser(data));
      dispatch(setError(null));
    }
  }, [isSuccess, data, dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(clearUser());

      const errorMessage = (error as any)?.data?.message || (error as any)?.message || 'Failed to load user profile';

      dispatch(setError(errorMessage));

      if ((error as any)?.status !== 401) {
        console.error('Error loading user profile:', error);
      }
    }
  }, [isError, error, dispatch]);

  return <>{children}</>;
};

export default GlobalUserLoader;
