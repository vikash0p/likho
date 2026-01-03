'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';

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
import useNavigationHook from '@/src/store/hooks/useNavigationHook';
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
        {/* TOP */}
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className='flex w-full items-center justify-between'>
              <Link href='/'>
                <Image src='/images/logo.png' alt='logo' width={100} height={100} className='h-auto w-16 sm:w-20' />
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

            {/* Folder Sidebar (only when logged in) */}
            {isAuthenticated && <NotesFolderSideBar />}
          </SidebarGroupContent>
        </SidebarGroup>

        {/* BOTTOM CTA */}
        {isAuthenticated && (
          <div className='mt-auto px-3 pb-4'>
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
