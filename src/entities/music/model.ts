import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { mmkvStorage } from '@shared/storage';

import { MusicStoreState } from './types';

export const useMusicStore = create<MusicStoreState>()(
  persist(
    set => ({
      userId: null,
      kinds: [],
      playlists: [],
      currentTrack: null,
      playRequestId: 0,
      presets: [],
      currentPreset: null,
      currentBand: null,
      urlTrack: null,
      playerStatus: null,

      setUserId: uid => set({ userId: uid }),
      setKinds: kinds => set({ kinds }),
      setPlaylist: playlists => set({ playlists }),
      setCurrentTrack: track =>
        set(state => ({
          currentTrack: track,
          playRequestId: state.playRequestId + 1,
        })),
      setPresets: presets => set({ presets }),
      setCurrentPreset: preset => set({ currentPreset: preset }),
      setCurrentBand: (index, bandLevel) =>
        set(state => ({
          currentBand: {
            ...state.currentBand,
            [index]: bandLevel,
          },
        })),
      setUrlTrack: urlTrack => set({ urlTrack }),
      setPlayerStatus: status => set({ playerStatus: status }),
    }),
    {
      name: 'ya-player-storage',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        currentBand: state.currentBand,
        currentPreset: state.currentPreset,
      }),
    },
  ),
);
