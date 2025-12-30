'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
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

import { Button } from '@/components/ui/button';
import { NOTES_SIDEBAR_NAV_ITEMS } from '@/src/constant/navbar.constant';
import NotesFolderSideBar from "./NotesFolderSideBar";

export default function NotesSideBar() {
  
  return (
    <Sidebar>
      <SidebarContent className='flex flex-col h-full'>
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
              {NOTES_SIDEBAR_NAV_ITEMS.map(item => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild>
                    <Link href={item.path}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            <div className='mt-3 ps-3 space-y-3'>
              <h3 className="flex flex-row gap-x-1.5"><FaFolder size={16} /> All Groups</h3>
              <NotesFolderSideBar />
            </div>
          </SidebarGroupContent>

        </SidebarGroup>

        {/* 🔽 BOTTOM FIXED CTA */}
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
