import { FeedbackType, PendingFeedback, Track } from '@shared/types';

export interface FeedbackStoreState {
  radioSessionId: string | null;
  batchId: string | null;
  from: string;
  trackId: string | null;
  timestamp: string | null;
  totalPlayedSeconds: number;
  trackLengthSeconds: number;
  pendingFeedbacks: PendingFeedback[];
  pendingTracks: string[];

  setStation: (p: {
    radioSessionId: string;
    batchId: string;
    from?: string;
  }) => void;
  setTrack: (track: Track) => void;
  markStarted: (position?: number) => void;
  addPendingFeedback: (type: FeedbackType) => void;
  clearPendingFeedbacks: () => void;
}
