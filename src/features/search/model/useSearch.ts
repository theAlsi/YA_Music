import { useCallback, useEffect, useState } from 'react';

interface UseSearch {
  searchText: string;

  setSearchText: React.Dispatch<React.SetStateAction<string>>;
  onClearSearch: () => void;
}

export const useSearch = (): UseSearch => {
  const [searchText, setSearchText] = useState('');

  const onClearSearch = useCallback(() => {
    setSearchText('');
  }, [setSearchText]);

  useEffect(() => {
    const time = setTimeout(() => {
      console.log(searchText);
    }, 1000);

    return () => clearTimeout(time);
  }, [searchText]);

  return {
    searchText,
    setSearchText,
    onClearSearch,
  };
};
