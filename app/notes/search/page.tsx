import type { Metadata } from "next";
import SearchContainer from '@/components/container/SearchContainer';

export const metadata:Metadata = {
  title: 'Search Notes | Likho',
  description: 'Search and find notes instantly.',
};


const SearchPage = () => {
  return <SearchContainer />;
};

export default SearchPage;
