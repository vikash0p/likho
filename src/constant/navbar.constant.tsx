import { FaNoteSticky } from 'react-icons/fa6';
import { AiFillHeart, AiFillSetting, TiHome, FaPlus, User, Palette } from '@/src/assets/icons';

export const NAVBAR = [
  { name: 'Home', path: '/' },
  { name: 'Login', path: '/login' },
  { name: 'Register', path: '/register' },
];

export const NAVBAR_LOGGED_IN = [
  { name: 'Notes', path: '/notes' },
];

export const NAV_ITEMS = [
  {
    name: 'Home',
    path: '/',
    icon: TiHome,
  },
  {
    name: 'Favourite',
    path: '/notes/favourite',
    icon: AiFillHeart,
  },

  {
    name: 'Add',
    path: '/notes/add',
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



export const NOTES_SIDEBAR_NAV_ITEMS = [
  {
    name: 'Notes',
    path: '/notes',
    icon: FaNoteSticky,
  },
  {
    name: 'Favourite',
    path: '/notes/favourite',
    icon: AiFillHeart,
  },

  {
    name: 'Settings',
    path: '/user',
    icon: AiFillSetting,
  },
];

export const TABS = [
  { id: 'profile', label: 'Profile', icon: <User className='h-4 w-4' /> },
  { id: 'theme', label: 'Theme', icon: <Palette className='h-4 w-4' /> },
];
