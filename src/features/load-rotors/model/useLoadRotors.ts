import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useMusicStore } from '@entities/music';

import { getRotorDashboard } from '@shared/api';
import { useApi } from '@shared/lib';
import { type StationsItem } from '@shared/types';

interface UseLoadRotors {
  stations: StationsItem[];
  isLoading: boolean;
  error: Error | null;
  currentStationIndex: string | null;
  onLoadStation: (stationId: string) => void;
}

export const useLoadRotors = (): UseLoadRotors => {
  const mountedRef = useRef(true);

  const sourceDefault = useMusicStore(s => s.sourceDefault);
  const setSourceDefault = useMusicStore(s => s.setSourceDefault);

  const [stations, setStations] = useState<StationsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const { run: getRotors } = useApi(getRotorDashboard);

  const currentStationIndex = useMemo(
    () => (sourceDefault?.source === 'station' ? sourceDefault.id : null),
    [sourceDefault],
  );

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

  const onLoadStation = useCallback((stationId: string) => {
    setSourceDefault({
      source: 'station',
      id: stationId,
    });
  }, []);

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
    currentStationIndex,
    onLoadStation,
  };
};
