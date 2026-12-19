import { memo } from 'react';
import type { Metadata } from 'next';
import FavouriteContainer from '@/components/notes/FavouriteContainer';

export const metadata: Metadata = {
  title: 'Favourite Notes | Likho',
  description: 'Access your favourite notes in one place.',
};

const FavouritePage = () => {
  return <FavouriteContainer />;
};

export default memo(FavouritePage);
