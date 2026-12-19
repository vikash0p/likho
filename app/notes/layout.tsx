'use client';
import NotesNavbar from '@/components/notes/NotesNavbar';
import NotesSideBar from '@/components/notes/NotesSideBar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <NotesSideBar />
      <SidebarInset className='min-h-svh w-full'>
        <NotesNavbar />
        <div className='flex-1 pb-20 lg:pb-0'>{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
