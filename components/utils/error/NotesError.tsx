/** biome-ignore-all lint/style/useImportType: <ignore> */
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { AlertCircle, RefreshCcw, Loader2, ArrowRight, UserX } from 'lucide-react';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError } from '@reduxjs/toolkit';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import useNavigationHook from '@/src/store/hooks/useNavigationHook';
import { useUser } from '@/src/store/redux-toolkit/hooks';

interface NotesErrorProps {
  error?: FetchBaseQueryError | SerializedError;
  retryAction?: () => Promise<void> | void;
  isLoading?: boolean;
}

const NotesError: React.FC<NotesErrorProps> = ({ error, retryAction, isLoading = false }) => {
  const [isRetrying, setIsRetrying] = useState(false);
  const { navigate, router } = useNavigationHook();

  const { isAuthenticated, isLoading: userLoading } = useUser();

  const isAuthError = !userLoading && !isAuthenticated;
  // const isAuthError = false

  const handleRetry = async () => {
    if (!retryAction) return;
    setIsRetrying(true);
    try {
      await retryAction();
    } finally {
      setTimeout(() => setIsRetrying(false), 400);
    }
  };

  const getNotesErrorMessage = () => {
    if (!error) return 'Failed to load notes.';
    if ('status' in error) {
      switch (error.status) {
        case 404:
          return 'No notes found or resource unavailable.';
        case 500:
          return 'Server error. Please try again later.';
        default:
          return 'Unable to fetch notes.';
      }
    }
    return 'Unexpected error occurred.';
  };

  return (
    <Card
      aria-live='assertive'
      className={cn(
        'mx-auto w-full max-w-sm text-center mt-10  ',
        'bg-gradient-to-b from-background/80 to-background/40',
        'backdrop-blur-sm border-2 border-dashed border-destructive/30 animate-fade-in',
      )}>
      <CardHeader className='space-y-4'>
        <div className='mx-auto w-12 h-12 rounded-full flex items-center justify-center bg-destructive/10 text-destructive'>
          {isAuthError ? <UserX className='h-6 w-6' /> : <AlertCircle className='h-6 w-6' />}
        </div>

        <CardTitle className='text-2xl font-bold tracking-tight text-destructive '>{isAuthError ? 'Login Required' : 'Unable to Load Notes'}</CardTitle>

        <CardDescription className='text-base leading-relaxed px-4 text-destructive'>
          {isAuthError ? 'Please sign in to access and manage your notes securely.' : getNotesErrorMessage()}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className='mx-auto w-64 h-64'>
          <Image
            src={isAuthError ? '/images/not-found.svg' : '/images/error.svg'}
            alt='Error illustration'
            width={256}
            height={256}
            priority
            className={cn('mx-auto opacity-90', isLoading && 'opacity-50')}
          />
        </div>
      </CardContent>

      <CardFooter>
        <div className='flex flex-col gap-5 w-full'>
          {/* Notes Retry Button (Only if user is logged in) */}
          {!isAuthError && retryAction && (
            <Button
              variant='outline'
              size='lg'
              onClick={handleRetry}
              disabled={isRetrying || isLoading}
              className='w-full gap-2 h-11 border-2'
              aria-label='Retry loading notes'>
              {isRetrying ? (
                <>
                  <Loader2 className='h-4 w-4 animate-spin' />
                  Retrying...
                </>
              ) : (
                <>
                  <RefreshCcw className='h-4 w-4' />
                  Try Again
                </>
              )}
            </Button>
          )}

          {/* Login CTA (Only if not authenticated) */}
          {isAuthError && (
            <Button
              size='lg'
              variant={'destructive'}
              className='group w-full gap-2 text-base shadow-md hover:shadow-lg transition-all'
              onClick={() => {
                navigate('/login');
                router.refresh();
              }}
              aria-label='Login to your account'>
              Login
              <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default NotesError;
