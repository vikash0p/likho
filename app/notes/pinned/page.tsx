import { memo } from 'react';
import type { Metadata } from 'next';
import PinnedContainer from '@/components/notes/PinnedContainer';

export const metadata: Metadata = {
  title: 'Pinned Notes | Likho',
  description: 'View and manage your pinned notes easily.',
};

const PinnedPage = () => {
  return <PinnedContainer />;
};

export default memo(PinnedPage);
