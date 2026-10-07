import { useCallback, useEffect, useState } from 'react';

import { getSearchMixedService } from '@shared/api';
import { useApi } from '@shared/lib';
import { SearchItem } from '@shared/types';

interface UseSearch {
  query: string;
  resultQuery: SearchItem[];

  setQuery: React.Dispatch<React.SetStateAction<string>>;
  onClearQuery: () => void;
}

export const useSearch = (): UseSearch => {
  const { run: getSearch } = useApi(getSearchMixedService);

  const [query, setQuery] = useState('');

  const [resultQuery, setResultQuery] = useState<SearchItem[]>([]);

  const onClearQuery = useCallback(() => {
    setQuery('');
  }, [setQuery]);

  useEffect(() => {
    if (!query.trim()) {
      setResultQuery([]);
      return;
    }

    const timer = setTimeout(async () => {
      const searchResult = await getSearch(query);

      if (!searchResult) return;

      const searchItems = searchResult.result.results;

      if (searchItems && searchItems.length) setResultQuery(searchItems);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return {
    query,
    resultQuery,
    setQuery,
    onClearQuery,
  };
};
