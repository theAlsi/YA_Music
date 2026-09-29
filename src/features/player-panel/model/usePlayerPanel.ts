import { useCallback, useEffect, useMemo, useRef } from 'react';

import { useShallow } from 'zustand/shallow';

import { useFeedbackStore } from '@entities/feedback-store';
import { SequenceStatus, useMusicStore } from '@entities/music';

import { useFeedbackBridge } from '@features/feedback-bridge';

import { removeLikeTrackService, setLikeTrackService } from '@shared/api';
import { useApi } from '@shared/lib';
import { VLCPlayerEmitter } from '@shared/native';
import { usePlayer } from '@shared/player-context';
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
  const { position } = usePlayer();
  const { sendFeedback } = useFeedbackBridge();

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

  const setTrack = useFeedbackStore(s => s.setTrack);
  const markStarted = useFeedbackStore(s => s.markStarted);

  const trackLikeId = useMemo(() => {
    const trackIds =
      track?.albums?.map(album => `${track.id}:${album.id}`) || [];

    return likeTracks.find(tr => trackIds.includes(tr));
  }, [track, likeTracks]);

  const isLiked = useMemo(() => Boolean(trackLikeId), [trackLikeId]);

  const isNotTrack = useMemo(() => !track, [track]);

  useEffect(() => {
    const subEnd = VLCPlayerEmitter.addListener(
      'onPlayerEndReached',
      async () => {
        if (repeatRef.current) changeTrack(true, shuffleRef.current);
      },
    );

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

  useEffect(() => {
    setTrack(`${track?.id}:${track?.albums?.[0]?.id}`);
  }, [track]);

  const onLikeClick = useCallback(
    async (isLike: boolean) => {
      if (!userId || !track) return;

      markStarted(position);

      if (isLike) {
        if (isLiked && trackLikeId) {
          await sendFeedback('unlike');

          await removeLike(String(userId), trackLikeId);
          removeLikeTrack(trackLikeId);

          return;
        }

        await sendFeedback('like');

        await setLike(String(userId), `${track.id}:${track.albums?.[0].id}`);

        return;
      }

      await sendFeedback('dislike');

      changeTrack(true, shuffleRef.current);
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
