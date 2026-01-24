import { Metadata } from "next";
import NotesContainer from "@/components/container/NotesContainer"

export const metadata:Metadata = {
  title: 'Your Notes',
  description: 'Create, edit, and organize your notes securely.',
};


const NotesPage = () => {
  return (
    <NotesContainer />
  )
}

export default NotesPage