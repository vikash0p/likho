'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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
import { Plus } from '@/src/assets/icons';
import { notesSideBarData } from '@/src/constant/navbar.constant';
import { useNavigationHook } from '@/src/store/hooks';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import NotesFolderSideBar from './NotesFolderSideBar';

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
    <Sidebar collapsible='icon' className='group'>
      <SidebarContent>
        {/* ---------------- Logo Section ---------------- */}
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className='flex items-center justify-between w-full'>
              {/* Full Logo (visible when NOT collapsed) */}
              <Link href='/notes' className='group-data-[collapsible=icon]:hidden'>
                <Image src='/images/logo.png' alt='logo' width={100} height={40} className='w-20 h-auto' />
              </Link>

              <SidebarTrigger className='lg:hidden' />
            </div>
          </SidebarGroupLabel>

          {/* ---------------- Navigation ---------------- */}
          <SidebarGroupContent>
            <Link href='/notes' className='hidden group-data-[collapsible=icon]:block'>
              <Image src='/images/splesh.png' alt='splash' width={32} height={32} className='w-8 h-8' />
            </Link>
            <SidebarMenu className='mt-5'>
              {NOTES_SIDEBAR_NAV_ITEMS.map(item => {
                const isActive = pathname === item.path;

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.path}
                        onClick={() => handleNavClick(item.path)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex items-center gap-2 rounded-xl transition-colors',
                          isActive
                            ? 'bg-primary font-semibold text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                        )}>
                        <item.icon />
                        <span className='group-data-[collapsible=icon]:hidden'>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>

            {/* Notes Folder (hide in icon mode) */}
            {isAuthenticated && (
              <div className='group-data-[collapsible=icon]:hidden mt-4'>
                <NotesFolderSideBar />
              </div>
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ---------------- Add Notes Button ---------------- */}
        {isAuthenticated && pathname !== '/notes/add' && (
          <div className='mt-auto pb-4 px-2 group-data-[collapsible=icon]:px-0'>
            {/* Full Button (uses px-3) */}
            <Button asChild className='w-full gap-2 group-data-[collapsible=icon]:hidden'>
              <Link href='/notes/add'>
                <Plus className='size-4' />
                Add Notes
              </Link>
            </Button>

            {/* Icon Button (NO px-3 influence) */}
            <div className='hidden group-data-[collapsible=icon]:flex px-0'>
              <Button asChild size='icon' className='mx-auto'>
                <Link href='/notes/add'>
                  <Plus className='size-4' />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
