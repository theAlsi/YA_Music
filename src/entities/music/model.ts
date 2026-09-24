import { create } from 'zustand';
import { MusicStoreState } from './types';

export const useMusicStore = create<MusicStoreState>()(set => ({
  userId: null,
  kinds: [],
  playlists: [],

  setUserId: uid => set({ userId: uid }),
  setKinds: kinds => set({ kinds }),
  setPlaylist: playlists => set({ playlists }),
}));
