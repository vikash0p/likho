import {  AiFillHeart,  AiFillSetting, BiSolidSearch, TiHome, FaPlus, User, Palette } from '@/src/assets/icons';
import { FaNoteSticky } from 'react-icons/fa6';

export const NAVBAR = [
  { name: 'Home', path: '/' },
  { name: 'Login', path: '/login' },
  { name: 'Register', path: '/register' },
];

export const NAVBAR_LOGGED_IN = [
];

export const NAV_ITEMS = [
  {
    name: 'Home',
    path: '/',
    icon: TiHome,
  },
  {
    name: 'Favourite',
    path: '/favourite',
    icon: AiFillHeart,
  },

  {
    name: 'Add',
    path: '/add',
    icon: FaPlus,
    isPrimary: true,
  },
  {
    name: 'Notes',
    path: '/notes',
    icon: FaNoteSticky,
  },
  {
    name: 'Settings',
    path: '/user',
    icon: AiFillSetting,
  },
];
export type INavItem = (typeof NAV_ITEMS)[number];

export const TABS = [
  { id: 'profile', label: 'Profile', icon: <User className='h-4 w-4' /> },
  { id: 'theme', label: 'Theme', icon: <Palette className='h-4 w-4' /> },
];
