import { memo } from 'react';
import type { Metadata } from 'next';
import SearchContainer from '@/components/notes/SearchContainer';

export const metadata: Metadata = {
  title: 'Search Notes | Likho',
  description: 'Search and find notes instantly.',
};

const SearchPage = () => {
  return <SearchContainer />;
};

export default memo(SearchPage);
