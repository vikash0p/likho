import NotesContainer from "@/components/container/NotesContainer"
import { Metadata } from "next";

export const metadata:Metadata = {
  title: 'Your Notes | Likho',
  description: 'Create, edit, and organize your notes securely.',
};


const NotesPage = () => {
  return (
    <NotesContainer />
  )
}

export default NotesPage