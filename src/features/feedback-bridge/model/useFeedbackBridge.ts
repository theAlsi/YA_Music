import { useCallback, useEffect } from 'react';

import { useFeedbackStore } from '@entities/feedback-store';
import { useMusicStore } from '@entities/music';

import { feedbackStationService } from '@shared/api';
import { useApi } from '@shared/lib';
import { VLCPlayerEmitter } from '@shared/native';
import { FeedbackType } from '@shared/types';

interface UseFeedbackBridge {
  sendFeedback: (type: FeedbackType) => Promise<void>;
}

export const useFeedbackBridge = (): UseFeedbackBridge => {
  const { run: feedbackStation } = useApi(feedbackStationService);

  const sendFeedback = useCallback(
    async (type: FeedbackType) => {
      const store = useFeedbackStore.getState();

      if (
        !store.radioSessionId ||
        !store.trackId ||
        !store.batchId ||
        !store.timestamp
      )
        return;

      try {
        await feedbackStation(store.radioSessionId, {
          type,
          trackId: store.trackId,
          batchId: store.batchId,
          timestamp: store.timestamp,
          from: store.from,
          ...(type === 'dislike' && {
            totalPlayedSeconds: store.totalPlayedSeconds,
          }),
        });
      } catch (err) {
        console.error(err);
      }
    },
    [feedbackStation],
  );

  const onPlayerEnd = useCallback(async (): Promise<void> => {
    const musicStore = useMusicStore.getState();

    const isRotor = musicStore.sourceDefault?.source === 'station';

    if (isRotor) {
      // При прослушивании канала и окончании трэка сохраняем фидбэк в массив
      const feedBackStore = useFeedbackStore.getState();

      feedBackStore.markStarted();
      feedBackStore.addPendingFeedback('trackFinished');

      return;
    }

    musicStore.changeTrack(true);
  }, []);

  useEffect(() => {
    const subStart = VLCPlayerEmitter.addListener('onPlayerStart', () => {
      const musicStore = useMusicStore.getState();

      if (musicStore.sourceDefault?.source === 'playlist') return;

      // Отправляем фидбэк только при прослушивании канала
      useFeedbackStore.getState().markStarted();

      sendFeedback('trackStarted');
    });

    const subEnd = VLCPlayerEmitter.addListener(
      'onPlayerEndReached',
      async () => {
        await onPlayerEnd();
      },
    );

    return () => {
      subStart.remove();
      subEnd.remove();
    };
  }, []);

  return {
    sendFeedback,
  };
};
