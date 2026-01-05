import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

type ErrorWithMessage = {
  message?: string;
};

export const getErrorMessage = (error: unknown, fallback = 'Something went wrong. Please try again.'): string => {
  // RTK Query error
  if ((error as FetchBaseQueryError)?.data) {
    const data = (error as FetchBaseQueryError).data as {
      message?: string;
    };

    return data?.message || fallback;
  }

  // Normal JS error
  if ((error as ErrorWithMessage)?.message) {
    return (error as ErrorWithMessage).message!;
  }

  return fallback;
};
