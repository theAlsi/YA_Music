import { useCallback, useEffect, useRef, useState } from 'react';

import { getRotorDashboard } from '@shared/api';
import { useApi } from '@shared/lib';
import { type StationsItem } from '@shared/types';

interface UseLoadRotors {
  stations: StationsItem[];
  isLoading: boolean;
  error: Error | null;
}

export const useLoadRotors = (): UseLoadRotors => {
  const mountedRef = useRef(true);

  const [stations, setStations] = useState<StationsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const { run: getRotors } = useApi(getRotorDashboard);

  const loadRotors = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const resultDashboard = await getRotors();

      if (!resultDashboard) return;

      const stationsResult = resultDashboard.result.stations;

      setStations(stationsResult);
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [getRotors]);

  useEffect(() => {
    mountedRef.current = true;
    loadRotors();

    return () => {
      mountedRef.current = false;
    };
  }, []);

  return {
    stations,
    isLoading,
    error,
  };
};
