'use client';
import NotesNavbar from '@/components/notes/NotesNavbar';
import NotesSideBar from '@/components/notes/NotesSideBar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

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
