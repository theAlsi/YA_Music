export const formatYear = (isoString: string) => {
  return isoString.split('T')[0].split('-')[0];
};
