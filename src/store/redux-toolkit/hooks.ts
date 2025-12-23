// biome-ignore assist/source/organizeImports: <ignore>
import { useSelector,useDispatch } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { AppDispatch, RootState } from './store';

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;


export const useUser=()=>useAppSelector(state=>state.user);