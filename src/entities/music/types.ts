import { Playlist } from '@shared/types';

export interface MusicStoreState {
  userId: number | null;
  kinds: number[];
  playlists: Playlist[];
  currentTrackId: number | null;
  playRequestId: number;
  presets: string[];
  currentPreset: string;

  setUserId: (uid: number) => void;
  setKinds: (kinds: number[]) => void;
  setPlaylist: (playlists: Playlist[]) => void;
  setCurrentTrackId: (id: number | null) => void;
  setPresets: (presets: string[]) => void;
  setCurrentPreset: (preset: string) => void;
}
