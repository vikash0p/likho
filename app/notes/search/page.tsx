import SearchContainer from '@/components/container/SearchContainer';
import { Metadata } from "next";

export const metadata:Metadata = {
  title: 'Search Notes | Likho',
  description: 'Search and find notes instantly.',
};


const SearchPage = () => {
  return <SearchContainer />;
};

export default SearchPage;
