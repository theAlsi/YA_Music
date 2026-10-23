import { useCallback, useEffect, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useFeedbackStore } from '@entities/feedback-store';
import { useMusicStore } from '@entities/music';

import {
  getLikeTracksService,
  getSessionTracksService,
  getStationByIdService,
} from '@shared/api';
import { useApi } from '@shared/lib';
import { Track } from '@shared/types';

interface UseLoadTracks {
  track: Track | null;
  tracks: Track[];
  isLoading: boolean;
  error: Error | null;
}

export const useLoadTracks = (): UseLoadTracks => {
  const {
    sourceDefault,
    playlists,
    tracks,
    setTracks,
    userId,
    setLikeTracks,
    changeTrack,
    playingTrack,
  } = useMusicStore(
    useShallow(s => ({
      sourceDefault: s.sourceDefault,
      playlists: s.playlists,
      tracks: s.tracks,
      setTracks: s.setTracks,
      userId: s.userId,
      setLikeTracks: s.setLikeTracks,
      changeTrack: s.changeTrack,
      playingTrack: s.playingTrack,
    })),
  );

  const { setStation, pendingTracks, pendingFeedbacks, radioSessionId } =
    useFeedbackStore(
      useShallow(s => ({
        radioSessionId: s.radioSessionId,
        setStation: s.setStation,
        pendingFeedbacks: s.pendingFeedbacks,
        pendingTracks: s.pendingTracks,
      })),
    );

  const mountedRef = useRef(true);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const { run: getStationById } = useApi(getStationByIdService);
  const { run: getLikeTracks } = useApi(getLikeTracksService);
  const { run: getSessionTracks } = useApi(getSessionTracksService);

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
    if (!userId) return;

    try {
      const likesResult = await getLikeTracks(String(userId));

      if (!likesResult) return;

      const likeTracks = likesResult.result.library.tracks;

      setLikeTracks(likeTracks);
    } catch (err) {
      console.error(err);
    }
  }, [userId, setLikeTracks]);

  const loadRotorTracks = useCallback(async (): Promise<void> => {
    if (!radioSessionId) return;

    try {
      // Получаем новую партию треков на основе массива предыдущих треков и фидбек
      const getSession = await getSessionTracks(
        radioSessionId,
        pendingTracks,
        pendingFeedbacks,
      );

      if (!getSession) return;

      const sessionResult = getSession.result;

      // Сохраняем новый batchId
      setStation({
        radioSessionId,
        batchId: sessionResult.batchId,
      });

      // Находим индекс текущего трека
      const foundIndex = tracks.findIndex(
        track => track.id === playingTrack?.id,
      );

      const oldTrackIds = tracks.slice(0, foundIndex + 1).map(tr => tr.id);

      // Выбираем треки
      const tracksStation = sessionResult.sequence.reduce(
        (acc, seq) =>
          seq.type === 'track' && !oldTrackIds.includes(seq.track.id)
            ? [...acc, seq.track]
            : acc,
        [] as Track[],
      );

      // И заменяем все последующие на новые
      const newTracks = [...tracks.slice(0, foundIndex + 1), ...tracksStation];

      setTracks(newTracks);
    } catch (err) {
      console.error(err);
    }
  }, [
    radioSessionId,
    getSessionTracks,
    pendingTracks,
    pendingFeedbacks,
    tracks,
    playingTrack,
  ]);

  useEffect(() => {
    loadLikes();

    if (sourceDefault?.source === 'station') return;

    const foundPlaylist = playlists.find(
      list => String(list.playlistUuid) === sourceDefault?.id,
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

  useEffect(() => {
    if (!pendingFeedbacks.length) return;

    const loadNextTracks = async () => {
      await loadRotorTracks();

      changeTrack(true);
    };

    const lastPending = pendingFeedbacks[pendingFeedbacks.length - 1];

    const lastType = lastPending.event.type;

    if (lastType === 'trackFinished') {
      const isLastTrack = playingTrack?.id === tracks.at(-1)?.id;

      isLastTrack ? loadNextTracks() : changeTrack(true);

      return;
    }

    if (!['dislike', 'skip'].includes(lastType)) return;

    loadNextTracks();
  }, [pendingFeedbacks]);

  return {
    track: playingTrack,
    tracks,
    isLoading,
    error,
  };
};
