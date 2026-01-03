'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { FaStar } from 'react-icons/fa6';

import { useToggleFavouriteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';

interface FavouriteButtonProps {
  isFavourite: boolean;
  id: string;
}

const FavouriteButton: React.FC<FavouriteButtonProps> = ({ isFavourite, id }) => {
  const { user } = useUser();
  const userId = user?.user._id;

  const [toggleFavourite, { isLoading }] = useToggleFavouriteMutation();

  const favouriteHandler = async () => {
    if (!id) return;

    try {
      await toggleFavourite({ id, userId }).unwrap();
    } catch (error) {
      console.error('Failed to toggle favourite', error);
    }
  };

  return (
    <button
      type='button'
      onClick={favouriteHandler}
      disabled={isLoading}
      aria-label='Toggle favourite'
      className='transition-transform hover:scale-110 disabled:opacity-50'>
      {isFavourite ? <FaStar size={18} className='text-yellow-500' /> : <Star size={18} />}
    </button>
  );
};

export default FavouriteButton;
