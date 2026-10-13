import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useMusicStore } from '@entities/music';

import { getWheelService } from '@shared/api';
import { useApi } from '@shared/lib';
import { type Station } from '@shared/types';

interface UseLoadRotors {
  stations: Station[];
  isLoading: boolean;
  error: Error | null;
  currentStationIndex: string | null;
  indexStart: number;

  onLoadStation: (stationId: string) => void;
}

export const useLoadRotors = (): UseLoadRotors => {
  const mountedRef = useRef(true);

  const sourceDefault = useMusicStore(s => s.sourceDefault);
  const setSourceDefault = useMusicStore(s => s.setSourceDefault);

  const [stations, setStations] = useState<Station[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const { run: getWheel } = useApi(getWheelService);

  const currentStationIndex = useMemo(
    () => (sourceDefault?.source === 'station' ? sourceDefault.id : null),
    [sourceDefault],
  );

  const indexStart = useMemo(() => {
    const foundIndex = stations.findIndex(
      station => station.idForFrom === currentStationIndex,
    );

    return foundIndex === -1 ? 0 : foundIndex;
  }, [currentStationIndex, stations]);

  const loadRotors = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const resultWheelService = await getWheel();

      if (!resultWheelService) return;

      const stationsWheel = resultWheelService.items.map(item => ({
        idForFrom: item.id,
        name: item.data.wave.name,
        icon: { imageUrl: item.data.agent.cover.uri },
      })) as Station[];

      setStations(stationsWheel);
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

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
    indexStart,

    onLoadStation,
  };
};
