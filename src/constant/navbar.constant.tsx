import type { IconType } from 'react-icons';
import type { LucideIcon } from 'lucide-react';
import { FaNoteSticky, FaRegistered } from 'react-icons/fa6';
import { MdPushPin } from 'react-icons/md';
import { RiLoginCircleFill } from 'react-icons/ri';
import { AiFillHeart, AiFillSetting, FaPlus, Palette, TiHome, User } from '@/src/assets/icons';
import { Heart, House, LogIn, NotebookText, Plus, Settings, UserPlus } from 'lucide-react';

export interface NavItem {
  name: string;
  path: string;
  icon: IconType;
  mobileIcon: LucideIcon;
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
    mobileIcon: House,
  },
  {
    name: 'Favourite',
    path: '/notes/favourite',
    icon: AiFillHeart,
    mobileIcon: Heart,
  },

  {
    name: 'Add',
    path: '/notes/add',
    icon: FaPlus,
    mobileIcon: Plus,
    isPrimary: true,
  },
  {
    name: 'Notes',
    path: '/notes',
    icon: FaNoteSticky,
    mobileIcon: NotebookText,
  },
  {
    name: 'Settings',
    path: '/user',
    icon: AiFillSetting,
    mobileIcon: Settings,
  },
];

export const MOBILE_NAV_ITEMS_NOT_LOGIN: NavItem[] = [
  {
    name: 'Home',
    path: '/',
    icon: TiHome,
    mobileIcon: House,
  },
  {
    name: 'Login',
    path: '/login',
    icon: RiLoginCircleFill,
    mobileIcon: LogIn,
  },
  {
    name: 'Register',
    path: '/register',
    icon: FaRegistered,
    mobileIcon: UserPlus,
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
