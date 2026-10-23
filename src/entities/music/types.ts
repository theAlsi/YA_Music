import { Playlist, Track, TrackLike } from '@shared/types';

export type SequenceStatus = {
  shuffle?: boolean;
  repeat?: boolean;
};

export type Source = 'playlist' | 'station';

export interface SourceDefault {
  source: Source;
  id: string;
}
export interface MusicStoreState {
  sourceDefault: SourceDefault | null;
  userId: number | null;
  kinds: number[];
  playlists: Playlist[];
  playingTrack: Track | null;
  currentTrackId: string | null;
  presets: string[];
  currentPreset: string | null;
  currentBand: Record<number, number> | null;
  volume: number;
  urlTrack: string | null;
  sequenceStatus: SequenceStatus | null;
  tracks: Track[];
  likeTracks: string[];
  hasPlaylistsUpdate: boolean;

  setSourceDefault: (source: SourceDefault) => void;
  setUserId: (uid: number) => void;
  setKinds: (kinds: number[]) => void;
  setPlaylist: (playlists: Playlist[]) => void;
  setCurrentTrack: (track: Track | null, isSaveCurrentTrack?: boolean) => void;
  setPresets: (presets: string[]) => void;
  setCurrentPreset: (preset: string | null) => void;
  setCurrentBand: (index: number, bandLevel: number) => void;
  setUrlTrack: (url: string) => void;
  changeTrack: (next?: boolean) => void;
  setSequenceStatus: (key: keyof SequenceStatus, value: boolean) => void;
  setTracks: (tracks: Track[]) => void;
  setLikeTracks: (tracks: TrackLike[]) => void;
  removeLikeTrack: (trackId: string) => void;
  setVolume: (volume: number) => void;
  togglePlaylistUpdate: () => void;
  updateTrackInQueue: (track: Track, isRemove?: boolean) => void;
}
