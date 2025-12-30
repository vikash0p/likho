'use client';
import NotesNavbar from "@/components/notes/NotesNavbar";
import NotesSideBar from '@/components/notes/NotesSideBar';
import { SidebarProvider,  } from '@/components/ui/sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <NotesSideBar />
      <main className="w-full">
          <NotesNavbar />
        {children}
      </main>
    </SidebarProvider>
  );
}
