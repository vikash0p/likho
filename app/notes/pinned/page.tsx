import PinnedContainer from "@/components/container/PinnedContainer"
import { Metadata } from "next";

export const metadata:Metadata = {
  title: 'Pinned Notes | Likho',
  description: 'View and manage your pinned notes easily.',
};

const PinnedPage = () => {
  return (
    <PinnedContainer />
  )
}

export default PinnedPage