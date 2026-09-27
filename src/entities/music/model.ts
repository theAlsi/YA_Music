import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { mmkvStorage } from '@shared/storage';

import { MusicStoreState } from './types';

export const useMusicStore = create<MusicStoreState>()(
  persist(
    (set, get) => ({
      userId: null,
      kinds: [],
      playlists: [],
      currentTrack: null,
      playRequestId: 0,
      presets: [],
      currentPreset: null,
      currentBand: null,
      urlTrack: null,
      currentPlaylistId: 0,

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
      setCurrentPlaylistId: playListId =>
        set({ currentPlaylistId: playListId }),
      changeTrack: (next = true) => {
        const { currentPlaylistId, playlists, currentTrack } = get();

        const playlist = playlists[currentPlaylistId];

        const foundTrackIndex =
          playlist.tracks.findIndex(
            track => String(track.id) === currentTrack?.id,
          ) + (next ? 1 : -1);

        const newIndex =
          foundTrackIndex >= playlist.tracks.length
            ? 0
            : foundTrackIndex < 0
            ? playlist.tracks.length - 1
            : foundTrackIndex;

        set({ currentTrack: playlist.tracks[newIndex].track });
      },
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
