import { Playlist, Track } from '@shared/types';

export type SequenceStatus = {
  shuffle?: boolean;
  repeat?: boolean;
};
export interface MusicStoreState {
  userId: number | null;
  kinds: number[];
  playlists: Playlist[];
  currentTrack: Track | null;
  playRequestId: number;
  presets: string[];
  currentPreset: string | null;
  currentBand: Record<number, number> | null;
  urlTrack: string | null;
  currentPlaylistId: number;
  sequenceStatus: SequenceStatus | null;

  setUserId: (uid: number) => void;
  setKinds: (kinds: number[]) => void;
  setPlaylist: (playlists: Playlist[]) => void;
  setCurrentTrack: (track: Track | null) => void;
  setPresets: (presets: string[]) => void;
  setCurrentPreset: (preset: string | null) => void;
  setCurrentBand: (index: number, bandLevel: number) => void;
  setUrlTrack: (url: string) => void;
  setCurrentPlaylistId: (playListId: number) => void;
  changeTrack: (next?: boolean, isShuffle?: boolean) => void;
  setSequenceStatus: (key: keyof SequenceStatus, value: boolean) => void;
}
