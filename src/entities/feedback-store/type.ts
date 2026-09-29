export interface FeedbackStoreState {
  radioSessionId: string | null;
  batchId: string | null;
  from: string;
  trackId: string | null;
  timestamp: string | null;
  totalPlayedSeconds: number;

  setStation: (p: {
    radioSessionId: string;
    batchId: string;
    from?: string;
  }) => void;
  setTrack: (trackId: string) => void;
  markStarted: (position?: number) => void;
}
