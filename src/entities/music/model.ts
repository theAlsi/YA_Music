import { create } from 'zustand';

import { MusicStoreState } from './types';

export const useMusicStore = create<MusicStoreState>()(set => ({
  userId: null,
  kinds: [],
  playlists: [],
  currentTrackId: null,
  playRequestId: 0,

  setUserId: uid => set({ userId: uid }),
  setKinds: kinds => set({ kinds }),
  setPlaylist: playlists => set({ playlists }),
  setCurrentTrackId: trackId =>
    set(state => ({
      currentTrackId: trackId,
      playRequestId: state.playRequestId + 1,
    })),
}));
