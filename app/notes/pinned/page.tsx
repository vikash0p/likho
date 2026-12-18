import type { Metadata } from "next";
import PinnedContainer from "@/components/container/PinnedContainer"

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