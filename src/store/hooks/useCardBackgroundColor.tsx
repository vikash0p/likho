'use client';

import { useTheme } from 'next-themes';
import { COLORS_OPTIONS_DARK, COLORS_OPTIONS_LIGHT } from '@/src/constant/colors.constant';

interface UseCardBackgroundColorParams {
  index: number;
}

export const useCardBackgroundColor = ({ index }: UseCardBackgroundColorParams) => {
  const { theme } = useTheme();

  const backgroundColors = theme === 'dark' ? COLORS_OPTIONS_DARK : COLORS_OPTIONS_LIGHT;

  const cardBackgroundColor = index < backgroundColors.length ? backgroundColors[index].color : backgroundColors[index % backgroundColors.length].color;

  return {
    cardBackgroundColor,
    theme
  };
};
