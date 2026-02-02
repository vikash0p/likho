'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus } from '@/src/assets/icons';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';

import { Button } from '@/components/ui/button';
import { notesSideBarData } from '@/src/constant/navbar.constant';
import NotesFolderSideBar from './NotesFolderSideBar';
import {useNavigationHook} from '@/src/store/hooks';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import { useUser } from '@/src/store/redux-toolkit/hooks';

export default function NotesSideBar() {
  const { pathname } = useNavigationHook();
  const { resetFilters } = useNotesFilterStore();
  const { isAuthenticated } = useUser();

  const NOTES_SIDEBAR_NAV_ITEMS = notesSideBarData().filter(item => {
    if (!item.requiresAuth) return true;
    return isAuthenticated;
  });

  const handleNavClick = (path: string) => {
    if (path === '/notes') resetFilters();
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className='flex items-center justify-between w-full'>
              <Link href='/'>
                <Image src='/images/logo.png' alt='logo' width={100} height={100} className='w-16 h-auto sm:w-20' />
              </Link>
              <SidebarTrigger className='lg:hidden' />
            </div>
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className='mt-5'>
              {NOTES_SIDEBAR_NAV_ITEMS.map(item => {
                const isActive = pathname === item.path;

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.path}
                        onClick={() => handleNavClick(item.path)}
                        className={isActive ? 'bg-primary text-primary-foreground font-semibold' : ''}>
                        <item.icon />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>

            {isAuthenticated && <NotesFolderSideBar />}
          </SidebarGroupContent>
        </SidebarGroup>

        {isAuthenticated && (
          <div className={`px-3 pb-4 mt-auto ${pathname === '/notes/add' ? 'hidden' : 'block'}`}>
            <Button asChild className='w-full gap-2'>
              <Link href='/notes/add'>
                <Plus className='size-4' />
                Add Notes
              </Link>
            </Button>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
