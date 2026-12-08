import { create } from 'zustand';

import { FeedbackStoreState } from './types';

export const useFeedbackStore = create<FeedbackStoreState>((set, get) => ({
  from: 'web-wave_landing_screen-my_wave-radio-default',
  radioSessionId: null,
  batchId: null,
  trackId: null,
  timestamp: null,
  totalPlayedSeconds: 0,
  trackLengthSeconds: 0,
  pendingFeedbacks: [],
  pendingTracks: [],

  setStation: ({ radioSessionId, batchId, from }) =>
    set(s => ({
      ...s,
      from: from ?? s.from,
      radioSessionId,
      batchId,
      pendingFeedbacks: [],
      pendingTracks: [],
    })),
  setTrack: track =>
    set({
      trackId: `${track?.id}:${track?.albums?.[0]?.id}`,
      trackLengthSeconds: track.durationMs / 1000,
      totalPlayedSeconds: track.durationMs / 1000,
    }),
  markStarted: position =>
    set(s => ({
      ...s,
      timestamp: new Date().toISOString(),
      ...(position && { totalPlayedSeconds: position }),
    })),
  addPendingFeedback: type => {
    const {
      batchId,
      trackId,
      timestamp,
      from,
      totalPlayedSeconds,
      trackLengthSeconds,
      pendingFeedbacks,
      pendingTracks,
    } = get();

    if (!batchId || !trackId || !timestamp) return;

    const feedBack = {
      from,
      batchId,
      event: {
        type,
        timestamp,
        trackId,
        ...(['trackFinished', 'skip', 'dislike'].includes(type) && {
          totalPlayedSeconds,
        }),
        ...(type === 'trackFinished' && { trackLengthSeconds }),
      },
    };

    set({
      pendingFeedbacks: [...pendingFeedbacks, feedBack],
      pendingTracks: [...pendingTracks, trackId],
    });
  },
  clearPendingFeedbacks: () => set({ pendingFeedbacks: [] }),
}));
