import { AiFillHome, AiFillHeart, AiFillPlusCircle, AiFillSetting, BiSolidSearch, } from '@/src/assets/icons';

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
    icon: AiFillHome,
  },
  {
    name: 'Favourite',
    path: '/favourite',
    icon: AiFillHeart,
  },

  {
    name: 'Add',
    path: '/add',
    icon: AiFillPlusCircle,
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
export type INavItem = typeof NAV_ITEMS[number];
