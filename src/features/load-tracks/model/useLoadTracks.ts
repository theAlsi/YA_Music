import { useCallback, useEffect, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { getStationByIdService } from '@shared/api';
import { useApi } from '@shared/lib';
import { Track } from '@shared/types';

interface UseLoadTracks {
  tracks: Track[];
  isLoading: boolean;
  error: Error | null;
}

export const useLoadTracks = (): UseLoadTracks => {
  const { sourceDefault, playlists, tracks, setTracks } = useMusicStore(
    useShallow(s => ({
      sourceDefault: s.sourceDefault,
      playlists: s.playlists,
      tracks: s.tracks,
      setTracks: s.setTracks,
    })),
  );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const mountedRef = useRef(true);

  const { run: getStationById } = useApi(getStationByIdService);

  const loadStation = useCallback(
    async (stationId?: string): Promise<Track[]> => {
      if (!stationId) {
        return [];
      }

      setIsLoading(true);
      setError(null);
      try {
        const stations = await getStationById(stationId);

        if (!stations) return [];

        const stationResult = stations.result;

        const tracksStation = stationResult.sequence.reduce(
          (acc, seq) => (seq.type === 'track' ? [...acc, seq.track] : acc),
          [] as Track[],
        );

        return tracksStation;
      } catch (err) {
        if (mountedRef.current) {
          setError(
            err instanceof Error ? err : new Error('Неизвестная ошибка'),
          );
        }
        return [];
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    mountedRef.current = true;

    if (sourceDefault?.source === 'playlist') {
      const foundPlaylist = playlists.find(
        list => String(list.uid) === sourceDefault.id,
      );

      if (!foundPlaylist) return;

      const tracksMap = foundPlaylist.tracks.reduce(
        (acc, item) => (item?.track ? [...acc, item.track] : acc),
        [] as Track[],
      );

      setTracks(tracksMap);

      return;
    }

    loadStation(sourceDefault?.id).then(res => {
      setTracks(res);
    });

    return () => {
      mountedRef.current = false;
    };
  }, [sourceDefault, playlists]);

  return {
    tracks,
    isLoading,
    error,
  };
};
