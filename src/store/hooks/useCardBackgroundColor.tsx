'use client';

import { useTheme } from 'next-themes';
import { COLORS_OPTIONS_DARK, COLORS_OPTIONS_LIGHT } from '@/src/constant/colors.constant';

interface UseCardBackgroundColorParams {
  noteId: string; // Use unique note ID instead of index
}

export const useCardBackgroundColor = ({ noteId }: UseCardBackgroundColorParams) => {
  const { theme, resolvedTheme } = useTheme();

  const currentTheme = theme === 'system' ? resolvedTheme : theme;

  const backgroundColors = currentTheme === 'dark' ? COLORS_OPTIONS_DARK : COLORS_OPTIONS_LIGHT;

  // Generate a consistent index from noteId
  const hash = Array.from(noteId).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colorIndex = hash % backgroundColors.length;

  const cardBackgroundColor = backgroundColors[colorIndex].color;

  return {
    cardBackgroundColor,
    theme: currentTheme,
  };
};
