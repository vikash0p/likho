// biome-ignore assist/source/organizeImports: <ignore>
import { useSelector,useDispatch } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { AppDispatch, RootState } from './store';

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;


export const useUser = () => {
  const user = useAppSelector(state => state.user.user);
  const isLoading = useAppSelector(state => state.user.isLoading);
  const error = useAppSelector(state => state.user.error);
  const isAuthenticated = useAppSelector(state => state.user.isAuthenticated);
  const userId = useAppSelector(state => state.user.user?.user._id ?? '');

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    userId,
  };
};
