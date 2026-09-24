import { Playlist } from '@shared/types';

export interface MusicStoreState {
  userId: number | null;
  kinds: number[];
  playlists: Playlist[];
  currentTrackId: number | null;
  playRequestId: number;

  setUserId: (uid: number) => void;
  setKinds: (kinds: number[]) => void;
  setPlaylist: (playlists: Playlist[]) => void;
  setCurrentTrackId: (id: number | null) => void;
}
