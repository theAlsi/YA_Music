import { Playlist, Track } from '@shared/types';

export interface PlayerStatus {
  isPlaying: boolean;
  duration: number;
}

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
  playerStatus: PlayerStatus | null;

  setUserId: (uid: number) => void;
  setKinds: (kinds: number[]) => void;
  setPlaylist: (playlists: Playlist[]) => void;
  setCurrentTrack: (track: Track | null) => void;
  setPresets: (presets: string[]) => void;
  setCurrentPreset: (preset: string | null) => void;
  setCurrentBand: (index: number, bandLevel: number) => void;
  setUrlTrack: (url: string) => void;
  setPlayerStatus: (status: PlayerStatus) => void;
}
