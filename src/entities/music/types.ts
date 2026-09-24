import { type Playlist } from 'yandex-music-client';

export interface MusicStoreState {
  userId: number | null;
  kinds: number[];
  playlists: Playlist[];

  setUserId: (uid: number) => void;
  setKinds: (kinds: number[]) => void;
  setPlaylist: (playlists: Playlist[]) => void;
}
