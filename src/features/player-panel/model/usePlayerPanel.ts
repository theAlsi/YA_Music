import { useCallback, useEffect, useMemo } from 'react';

import { useShallow } from 'zustand/shallow';

import { useFeedbackStore } from '@entities/feedback-store';
import { SequenceStatus, useMusicStore } from '@entities/music';

import { useFeedbackBridge } from '@features/feedback-bridge';

import { removeLikeTrackService, setLikeTrackService } from '@shared/api';
import { useApi } from '@shared/lib';
import { usePlayer } from '@shared/player-context';
import { Track } from '@shared/types';

interface UsePlayerPanel {
  isNotTrack: boolean;
  track: Track | null;
  urlTrack: string | null;
  sequenceStatus: SequenceStatus | null;
  isLiked: boolean;

  onLikeClick: (isLike: boolean) => Promise<void>;
  onChangeTrack: (next: boolean) => void;
}

export const usePlayerPanel = (): UsePlayerPanel => {
  const { position } = usePlayer();
  const { sendFeedback } = useFeedbackBridge();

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
    sourceDefault,
  } = useMusicStore(
    useShallow(s => ({
      track: s.currentTrack,
      urlTrack: s.urlTrack,
      changeTrack: s.changeTrack,
      sequenceStatus: s.sequenceStatus,
      userId: s.userId,
      likeTracks: s.likeTracks,
      removeLikeTrack: s.removeLikeTrack,
      sourceDefault: s.sourceDefault,
    })),
  );

  const { setTrack, markStarted, addPendingFeedback } = useFeedbackStore(
    useShallow(s => ({
      setTrack: s.setTrack,
      markStarted: s.markStarted,
      addPendingFeedback: s.addPendingFeedback,
    })),
  );

  const trackLikeId = useMemo(() => {
    const trackIds =
      track?.albums?.map(album => `${track.id}:${album.id}`) || [];

    return likeTracks.find(tr => trackIds.includes(tr));
  }, [track, likeTracks]);

  const isLiked = useMemo(() => Boolean(trackLikeId), [trackLikeId]);

  const isNotTrack = useMemo(() => !track, [track]);

  useEffect(() => {
    if (track) setTrack(track);
  }, [track]);

  const onLikeClick = useCallback(
    async (isLike: boolean) => {
      if (!userId || !track) return;

      markStarted((track.durationMs / 1000) * (position / 100));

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

      addPendingFeedback('dislike');
    },
    [track, userId, isLiked, trackLikeId],
  );

  const onChangeTrack = async (next: boolean) => {
    if (sourceDefault?.source === 'station' && track && next) {
      markStarted((track.durationMs / 1000) * (position / 100));

      addPendingFeedback('skip');

      return;
    }

    changeTrack(next);
  };

  return {
    isNotTrack,
    track,
    urlTrack,
    sequenceStatus,
    isLiked,

    onLikeClick,
    onChangeTrack,
  };
};
