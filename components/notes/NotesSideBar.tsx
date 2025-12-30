'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Plus } from 'lucide-react';
import { FaFolder } from 'react-icons/fa';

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

import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

import { Button } from '@/components/ui/button';
import { NOTES_SIDEBAR_NAV_ITEMS } from '@/src/constant/navbar.constant';
import NotesFolderSideBar from './NotesFolderSideBar';
import useNavigationHook from '@/src/store/hooks/useNavigationHook';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';

export default function NotesSideBar() {
  const { pathname } = useNavigationHook();
  const { resetFilters } = useNotesFilterStore();

  const handleNavClick = (path: string) => {
    if (path === '/notes') resetFilters();
  };

  return (
    <Sidebar>
      <SidebarContent className=''>
        {/* TOP */}
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className='flex justify-between items-center w-full'>
              <Link href='/'>
                <Image src='/images/logo.png' alt='logo' width={100} height={100} className='w-16 sm:w-20 h-auto' />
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
             <NotesFolderSideBar />

          </SidebarGroupContent>
        </SidebarGroup>

        {/* BOTTOM CTA */}
        <div className='mt-auto px-3 pb-4'>
          <Button asChild className='w-full gap-2'>
            <Link href='/notes/add'>
              <Plus className='size-4' />
              Add Notes
            </Link>
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
