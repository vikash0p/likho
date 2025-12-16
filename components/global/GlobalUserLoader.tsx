'use client';

import React, { useEffect, useRef } from 'react';
import { useLazyGetUserProfileQuery } from '@/src/store/redux-toolkit/api/userApi';
import { useAppDispatch, useAppSelector } from '@/src/store/redux-toolkit/hooks';
import { setUser, clearUser, setError, setLoading } from '@/src/store/redux-toolkit/slices/userSlice';
import { useRouter } from 'next/navigation';

type Props = {
  children: React.ReactNode;
  requireAuth?: boolean;
  loadingComponent?: React.ReactNode;
};

const GlobalUserLoader: React.FC<Props> = ({ children, requireAuth = false, loadingComponent = null }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { user } = useAppSelector(s => s.user);
  const [trigger, { data, isFetching, isLoading, isError, error, isSuccess }] = useLazyGetUserProfileQuery();

  const hasFetchedRef = useRef(false);
  const handled401Ref = useRef(false);

  /* 🔹 Fetch user ONLY once */
  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      trigger(undefined);
    }
  }, [trigger]);

  /* 🔹 Loading state */
  useEffect(() => {
    dispatch(setLoading(isLoading || isFetching));
  }, [isLoading, isFetching, dispatch]);

  /* 🔹 Success */
  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setUser(data));
      dispatch(setError(null));
    }
  }, [isSuccess, data, dispatch]);

  /* 🔹 Handle 401 ONLY ONCE */
  useEffect(() => {
    if (!isError || handled401Ref.current) return;

    const status = (error as any)?.status;

    if (status === 401) {
      handled401Ref.current = true;
      dispatch(clearUser());
      dispatch(setError('Session expired'));

      if (requireAuth) {
        router.replace('/login');
      }
    }
  }, [isError, error, requireAuth, router, dispatch]);

  /* 🔹 Guard protected routes */
  useEffect(() => {
    if (requireAuth && !isLoading && !isFetching && !user) {
      router.replace('/login');
    }
  }, [requireAuth, user, isLoading, isFetching, router]);

  if ((isLoading || isFetching) && loadingComponent) {
    return <>{loadingComponent}</>;
  }

  return <>{children}</>;
};

export default GlobalUserLoader;
