import { create } from 'zustand';

import { FeedbackStoreState } from './type';

export const useFeedbackStore = create<FeedbackStoreState>(set => ({
  from: 'web-wave_landing_screen-my_wave-radio-default',
  radioSessionId: null,
  batchId: null,
  trackId: null,
  timestamp: null,
  totalPlayedSeconds: 0,

  setStation: ({ radioSessionId, batchId, from }) =>
    set(s => ({
      ...s,
      radioSessionId,
      batchId,
      from: from ?? s.from,
    })),
  setTrack: trackId => set({ trackId }),
  markStarted: position =>
    set(s => ({
      ...s,
      timestamp: new Date().toISOString(),
      ...(position && { totalPlayedSeconds: position }),
    })),
}));
