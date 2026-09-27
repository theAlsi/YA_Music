import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { randomExcept } from '@shared/lib';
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
      sequenceStatus: null,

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
      changeTrack: (next = true, isShuffle = false) => {
        const { currentPlaylistId, playlists, currentTrack } = get();

        const playlist = playlists[currentPlaylistId];

        const foundTrackIndex = playlist.tracks.findIndex(
          track => String(track.id) === currentTrack?.id,
        );

        let newIndex = 0;

        if (isShuffle) {
          newIndex = randomExcept(playlist.tracks.length, foundTrackIndex);
        } else {
          const newTrackIndex = foundTrackIndex + (next ? 1 : -1);

          newIndex =
            newTrackIndex >= playlist.tracks.length
              ? 0
              : newTrackIndex < 0
              ? playlist.tracks.length - 1
              : newTrackIndex;
        }

        set({ currentTrack: playlist.tracks[newIndex].track });
      },
      setSequenceStatus: (key, value) =>
        set(state => ({
          sequenceStatus: {
            ...state.sequenceStatus,
            [key]: value,
          },
        })),
    }),
    {
      name: 'ya-player-storage',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        currentBand: state.currentBand,
        currentPreset: state.currentPreset,
        sequenceStatus: state.sequenceStatus,
      }),
    },
  ),
);
