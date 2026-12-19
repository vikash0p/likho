'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useGetUserProfileQuery } from '@/src/store/redux-toolkit/api/userApi';
import { clearUser, setError, setLoading, setUser } from '@/src/store/redux-toolkit/slices/userSlice';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { getErrorMessage } from '@/src/utils/getErrorMessage';

const AUTHENTICATED_ENTRY_ROUTES = new Set(['/', '/login', '/register']);

interface GlobalUserLoaderProps {
  children: React.ReactNode;
}

export const GlobalUserLoader: React.FC<GlobalUserLoaderProps> = ({ children }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useUser();

  const { data, isLoading, isFetching, isError, error, isSuccess } = useGetUserProfileQuery(undefined, {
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

      dispatch(setError(getErrorMessage(error, 'Failed to load user profile')));

      if (!error || typeof error !== 'object' || !('status' in error) || error.status !== 401) {
        console.error('Error loading user profile:', error);
      }
    }
  }, [isError, error, dispatch]);

  const isEntryRoute = AUTHENTICATED_ENTRY_ROUTES.has(pathname);
  const hasVerifiedUser = isSuccess && !isFetching && Boolean(data);
  const shouldRedirect = isEntryRoute && hasVerifiedUser;
  const isVerifyingExistingSession = isEntryRoute && isAuthenticated && isFetching;

  useEffect(() => {
    if (shouldRedirect) {
      router.replace('/notes');
    }
  }, [router, shouldRedirect]);

  if (shouldRedirect || isVerifyingExistingSession) {
    return (
      <output className='grid min-h-svh place-items-center px-4'>
        <div className='flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-sm'>
          <span aria-hidden='true' className='size-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary' />
          <span className='text-sm text-muted-foreground'>Taking you to your notes...</span>
        </div>
      </output>
    );
  }

  return <>{children}</>;
};

export default GlobalUserLoader;
