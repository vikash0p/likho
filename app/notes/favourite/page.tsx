import FavouriteContainer from "@/components/container/FavouriteContainer";
import { Metadata } from "next";

export const metadata:Metadata = {
  title: 'Favourite Notes | Likho',
  description: 'Access your favourite notes in one place.',
};

const FavouritePage = () => {
  return <FavouriteContainer />;
};

export default FavouritePage;
