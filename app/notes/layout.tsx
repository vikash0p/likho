'use client';
import NotesNavbar from '@/components/notes/NotesNavbar';
import NotesSideBar from '@/components/notes/NotesSideBar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <NotesSideBar />
      <SidebarInset className='w-full  '>
        <NotesNavbar />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
