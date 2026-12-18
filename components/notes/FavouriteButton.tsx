'use client';
import type React from 'react';
import { FaStar, Star } from '@/src/assets/icons';
import { useAppToast } from "@/src/store/hooks";
import { useToggleFavouriteMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { getErrorMessage } from "@/src/utils";

interface FavouriteButtonProps {
  isFavourite: boolean;
  id: string;
}

const FavouriteButton: React.FC<FavouriteButtonProps> = ({ isFavourite, id }) => {
  const { userId } = useUser();
  const [toggleFavourite, { isLoading }] = useToggleFavouriteMutation();
  const {showToast}=useAppToast();

  const favouriteHandler = async () => {
    if (!id) return;
    try {
      await toggleFavourite({ id, userId }).unwrap();
      showToast('Note favourited successfully', 'success');

    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  };

  return (
    <button
      type='button'
      onClick={favouriteHandler}
      disabled={isLoading}
      aria-label='Toggle favourite'
      className='transition-transform hover:scale-110 disabled:opacity-50'>
      {isFavourite ? <FaStar size={18} className=' dark:text-yellow-500' /> : <Star size={18} />}
    </button>
  );
};

export default FavouriteButton;
