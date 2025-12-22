import {  AiFillHeart,  AiFillSetting, BiSolidSearch, TiHome, FaPlus, User, Palette } from '@/src/assets/icons';

export const NAVBAR = [
  { name: 'Notes', path: '/' },
  { name: 'Favourite', path: '/favourite' },
  { name: 'Login', path: '/login' },
  { name: 'Register', path: '/register' },
];

export const NAVBAR_LOGGED_IN = [
  { name: 'Notes', path: '/' },
  { name: 'Favourite', path: '/favourite' },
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
    name: 'Search',
    path: '/search',
    icon: BiSolidSearch,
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
