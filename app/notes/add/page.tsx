import type { Metadata } from "next";
import AddContainer from "@/components/container/AddContainer";

export const metadata: Metadata = {
  title: "Add Note | Likho",
  description: "Create a new note quickly and securely.",
};

const AddNotes = () => {
  return <AddContainer />;
};

export default AddNotes;
