'use client';
import React, { useEffect, useRef } from 'react';
import { useLazyGetUserProfileQuery, useLogoutUserMutation } from '@/src/store/redux-toolkit/api/userApi';
import { useAppDispatch, useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { setUser, clearUser, setError, setLoading } from '@/src/store/redux-toolkit/slices/userSlice';
import { useRouter } from 'next/navigation';

type Props = {
  children: React.ReactNode;
  requireAuth?: boolean;
  refetchIntervalMs?: number;
  loadingComponent?: React.ReactNode;
};

const GlobalUserLoader: React.FC<Props> = ({ children, requireAuth = false, refetchIntervalMs = 0, loadingComponent = null }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isAuthenticated, user } = useAppSelector(s => s.user);
  const [trigger, { data, isFetching, isLoading, error, isError, isSuccess, }] = useLazyGetUserProfileQuery();

  const [logoutUser, { isLoading: logoutLoading }] = useLogoutUserMutation();

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const getErrorMessage = (err: unknown) => {
    try {
      const e = err as any;
      if (!e) return 'Unknown error';
      if (e?.data?.message) return String(e.data.message);
      if (typeof e?.data === 'string') return e.data;
      if (e?.error) return String(e.error);
      if (e?.message) return String(e.message);
      return JSON.stringify(e);
    } catch {
      return 'Unknown error';
    }
  };

  useEffect(() => {
    if (!user || !isAuthenticated) {
      trigger(undefined);
    }
  }, []);

  useEffect(() => {
    if (!mountedRef.current) return;
    dispatch(setLoading(!!(isLoading || isFetching || logoutLoading)));
  }, [isLoading, isFetching, logoutLoading, dispatch]);

  useEffect(() => {
    if (!mountedRef.current) return;

    if (data && isSuccess) {
      dispatch(setUser(data));
      dispatch(setError(null));
    }

    if (isError) {
      const message = getErrorMessage(error);
      const e = error as any;
      const statusCode = e?.status ?? e?.originalStatus ?? null;

      if (statusCode === 401) {
        (async () => {
          try {
            await logoutUser(undefined).unwrap();
          } catch {
          } finally {
            if (!mountedRef.current) return;
            dispatch(clearUser());
            dispatch(setError('Session expired. Please sign in again.'));
            if (requireAuth) {
              router.push('/login');
            }
          }
        })();
        return;
      }
      dispatch(setError(message));
    }
  }, [data, isError, error, dispatch, logoutUser, requireAuth, router, isSuccess]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && (!user || !isAuthenticated)) {
        trigger(undefined);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [user, isAuthenticated]);

  useEffect(() => {
    if (!refetchIntervalMs || refetchIntervalMs <= 0) return undefined;
    const id = setInterval(() => {
      if (!user || !isAuthenticated) {
        trigger(undefined);
      }
    }, refetchIntervalMs);
    return () => clearInterval(id);
  }, [refetchIntervalMs, user, isAuthenticated]);

  useEffect(() => {
    if (!requireAuth) return;
    const isBusy = isLoading || isFetching || logoutLoading;
    if (!isBusy && !user) {
      router.push('/login');
    }
  }, [requireAuth, isLoading, isFetching, logoutLoading, user]);

  const initialBusy = isLoading || isFetching || logoutLoading;

  if (initialBusy && loadingComponent) {
    return <>{loadingComponent}</>;
  }

  return <>{children}</>;
};

export default GlobalUserLoader;
