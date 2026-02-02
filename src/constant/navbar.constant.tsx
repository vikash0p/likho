import { FaNoteSticky } from 'react-icons/fa6';
import { AiFillHeart, AiFillSetting, TiHome, FaPlus, User, Palette } from '@/src/assets/icons';
import { FaRegistered } from 'react-icons/fa6';
import { RiLoginCircleFill } from 'react-icons/ri';
import type { IconType } from 'react-icons';
import { MdPushPin } from 'react-icons/md';

export interface NavItem {
  name: string;
  path: string;
  icon: IconType;
  isPrimary?: boolean; // 👈 optional
}

export const NAVBAR = [
  { name: 'Home', path: '/' },
  { name: 'Login', path: '/login' },
  { name: 'Register', path: '/register' },
];

export const NAVBAR_LOGGED_IN = [
  { name: 'Notes', path: '/notes' },
];

export const NAV_ITEMS: NavItem[] = [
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

export const MOBILE_NAV_ITEMS_NOT_LOGIN: NavItem[] = [
  {
    name: 'Home',
    path: '/',
    icon: TiHome,
  },
  {
    name: 'Login',
    path: '/login',
    icon: RiLoginCircleFill,
  },
  {
    name: 'Register',
    path: '/register',
    icon: FaRegistered,
  },
];

export const notesSideBarData =()=>{
  return [
    {
      name: 'Notes',
      path: '/notes',
      icon: FaNoteSticky,
    },
    {
      name: 'Favourite',
      path: '/notes/favourite',
      icon: AiFillHeart,
      requiresAuth: true,
    },
    {
      name:"Pinned",
      path:"/notes/pinned",
      icon:MdPushPin,
      requiresAuth: true

    },

    {
      name: 'Settings',
      path: '/user',
      icon: AiFillSetting,
      requiresAuth: true,
    },
  ];
}

export const TABS = [
  { id: 'profile', label: 'Profile', icon: <User className='w-4 h-4' /> },
  { id: 'theme', label: 'Theme', icon: <Palette className='w-4 h-4' /> },
];
