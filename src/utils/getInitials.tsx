
export const getInitials = (name?: string): string => {
  if (!name) return '';

  return name
    .trim()
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .toUpperCase();
};
