import { useCallback, useEffect, useMemo, useRef } from 'react';

import { useShallow } from 'zustand/shallow';

import { SequenceStatus, useMusicStore } from '@entities/music';

import { removeLikeTrackService, setLikeTrackService } from '@shared/api';
import { useApi } from '@shared/lib';
import { VLCPlayerEmitter } from '@shared/native';
import { Track } from '@shared/types';

interface UsePlayerPanel {
  isNotTrack: boolean;
  track: Track | null;
  urlTrack: string | null;
  sequenceStatus: SequenceStatus | null;
  isLiked: boolean;

  onLikeClick: (isLike: boolean) => Promise<void>;
}

export const usePlayerPanel = (): UsePlayerPanel => {
  const repeatRef = useRef(false);
  const shuffleRef = useRef(false);

  const { run: setLike } = useApi(setLikeTrackService);
  const { run: removeLike } = useApi(removeLikeTrackService);

  const {
    track,
    urlTrack,
    changeTrack,
    sequenceStatus,
    userId,
    likeTracks,
    removeLikeTrack,
  } = useMusicStore(
    useShallow(s => ({
      track: s.currentTrack,
      urlTrack: s.urlTrack,
      changeTrack: s.changeTrack,
      sequenceStatus: s.sequenceStatus,
      userId: s.userId,
      likeTracks: s.likeTracks,
      removeLikeTrack: s.removeLikeTrack,
    })),
  );

  const trackLikeId = useMemo(() => {
    const trackIds =
      track?.albums?.map(album => `${track.id}:${album.id}`) || [];

    return likeTracks.find(tr => trackIds.includes(tr));
  }, [track, likeTracks]);

  const isLiked = useMemo(() => Boolean(trackLikeId), [trackLikeId]);

  useEffect(() => {
    const subEnd = VLCPlayerEmitter.addListener('onPlayerEndReached', () => {
      if (repeatRef.current) changeTrack(true, shuffleRef.current);
    });

    return () => {
      subEnd.remove();
    };
  }, []);

  useEffect(() => {
    repeatRef.current = Boolean(sequenceStatus?.repeat);
  }, [sequenceStatus?.repeat]);

  useEffect(() => {
    shuffleRef.current = Boolean(sequenceStatus?.shuffle);
  }, [sequenceStatus?.shuffle]);

  const isNotTrack = useMemo(() => !track, [track]);

  const onLikeClick = useCallback(
    async (isLike: boolean) => {
      if (!userId || !track) return;

      if (isLike) {
        if (isLiked && trackLikeId) {
          await removeLike(String(userId), trackLikeId);
          removeLikeTrack(trackLikeId);

          return;
        }

        await setLike(String(userId), `${track.id}:${track.albums?.[0].id}`);
      }
    },
    [track, userId, isLiked, trackLikeId],
  );

  return {
    isNotTrack,
    track,
    urlTrack,
    sequenceStatus,
    isLiked,

    onLikeClick,
  };
};
