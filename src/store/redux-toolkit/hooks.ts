// biome-ignore assist/source/organizeImports: <ignore>
import { useSelector,useDispatch } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { AppDispatch, RootState } from './store';

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;


export const useUser=()=>useAppSelector(state=>{
  const userId=state.user.user?.user._id
  return {
    user: state.user.user,
    isLoading: state.user.isLoading,
    error: state.user.error,
    userId: userId !== undefined ? userId : '',
    isAuthenticated: state.user.isAuthenticated,
  };

});