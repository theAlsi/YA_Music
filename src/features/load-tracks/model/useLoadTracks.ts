import { useCallback, useEffect, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useFeedbackStore } from '@entities/feedback-store';
import { useMusicStore } from '@entities/music';

import { getLikeTraksService, getStationByIdService } from '@shared/api';
import { useApi } from '@shared/lib';
import { Track } from '@shared/types';

interface UseLoadTracks {
  tracks: Track[];
  isLoading: boolean;
  error: Error | null;
}

export const useLoadTracks = (): UseLoadTracks => {
  const { sourceDefault, playlists, tracks, setTracks, userId, setLikeTracks } =
    useMusicStore(
      useShallow(s => ({
        sourceDefault: s.sourceDefault,
        playlists: s.playlists,
        tracks: s.tracks,
        setTracks: s.setTracks,
        userId: s.userId,
        setLikeTracks: s.setLikeTracks,
      })),
    );

  const setStation = useFeedbackStore(s => s.setStation);

  const mountedRef = useRef(true);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const { run: getStationById } = useApi(getStationByIdService);
  const { run: getLikeTraks } = useApi(getLikeTraksService);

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

        setStation({
          radioSessionId: stationResult.radioSessionId,
          batchId: stationResult.batchId,
        });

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

  const loadLikes = useCallback(async () => {
    try {
      const likesResult = await getLikeTraks(String(userId));

      if (!likesResult) return;

      const likeTracks = likesResult.result.library.tracks;

      setLikeTracks(likeTracks);
    } catch (err) {
      console.error(err);
    }
  }, [userId, setLikeTracks]);

  useEffect(() => {
    loadLikes();

    if (sourceDefault?.source === 'station') return;

    const foundPlaylist = playlists.find(
      list => String(list.uid) === sourceDefault?.id,
    );

    if (!foundPlaylist) return;

    const tracksMap = foundPlaylist.tracks.reduce(
      (acc, item) => (item?.track ? [...acc, item.track] : acc),
      [] as Track[],
    );

    setTracks(tracksMap);
  }, [playlists, sourceDefault]);

  useEffect(() => {
    mountedRef.current = true;

    if (sourceDefault?.source === 'playlist') return;

    loadStation(sourceDefault?.id).then(res => {
      setTracks(res);
    });

    return () => {
      mountedRef.current = false;
    };
  }, [sourceDefault]);

  return {
    tracks,
    isLoading,
    error,
  };
};
