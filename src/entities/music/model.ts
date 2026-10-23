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
      playingTrack: null,
      currentTrackId: null,
      presets: [],
      currentPreset: null,
      currentBand: null,
      urlTrack: null,
      sequenceStatus: null,
      sourceDefault: null,
      tracks: [],
      likeTracks: [],
      volume: 0,
      hasPlaylistsUpdate: false,

      setUserId: uid => set({ userId: uid }),
      setKinds: kinds => set({ kinds }),
      setPlaylist: playlists => set({ playlists }),
      setCurrentTrack: (track, isSave = true) =>
        set({
          playingTrack: track,
          ...(isSave && { currentTrackId: track?.id || null }),
        }),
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
      changeTrack: (next = true) => {
        const { tracks, sequenceStatus, sourceDefault, currentTrackId } = get();

        const foundTrackIndex = tracks.findIndex(
          track => String(track.id) === currentTrackId,
        );

        let newIndex = 0;

        if (sourceDefault?.source === 'playlist' && sequenceStatus?.shuffle) {
          // Если включено перемешивание, то получаем случайное число от 0 до количества треков, кроме найденного
          newIndex = randomExcept(tracks.length, foundTrackIndex);
        } else {
          // Выбираем следующий трек (если next - true) или предыдущий (если next - false)
          const newTrackIndex = foundTrackIndex + (next ? 1 : -1);

          // Просто если больше количества треков, берем 0, если меньше 0, то последний
          newIndex =
            newTrackIndex >= tracks.length
              ? 0
              : newTrackIndex < 0
              ? tracks.length - 1
              : newTrackIndex;
        }

        set({
          playingTrack: tracks[newIndex],
          currentTrackId: tracks[newIndex].id,
        });
      },
      setSequenceStatus: (key, value) =>
        set(state => ({
          sequenceStatus: {
            ...state.sequenceStatus,
            [key]: value,
          },
        })),
      setSourceDefault: source => set({ sourceDefault: source }),
      setTracks: tracks => set({ tracks }),
      setLikeTracks: likeTracks => {
        const tracks =
          likeTracks?.map(track => `${track.id}:${track.albumId}`) || [];

        set({ likeTracks: tracks });
      },
      removeLikeTrack: trackId => {
        const { likeTracks } = get();

        const filterLikeTracks = likeTracks.filter(track => track !== trackId);

        set({ likeTracks: filterLikeTracks });
      },
      setVolume: volume => set({ volume }),
      togglePlaylistUpdate: () =>
        set(state => ({ hasPlaylistsUpdate: !state.hasPlaylistsUpdate })),
      updateTrackInQueue: (track, isRemove = false) => {
        const { tracks, playingTrack, currentTrackId, changeTrack } = get();

        if (isRemove) {
          const foundRemovedIndex = tracks.findIndex(
            item => item.id === track.id,
          );

          if (foundRemovedIndex === -1) return;

          if (track.id === playingTrack?.id) changeTrack(true);

          const newTracks = [
            ...tracks.slice(0, foundRemovedIndex),
            ...tracks.slice(foundRemovedIndex + 1),
          ];

          set({ tracks: newTracks });
          return;
        }

        const foundTrackIndex = tracks.findIndex(
          item => String(item.id) === currentTrackId,
        );

        const position =
          foundTrackIndex === -1 ? tracks.length : foundTrackIndex + 1;

        const newTracks = [
          ...tracks.slice(0, position),
          track,
          ...tracks.slice(position),
        ];

        set({
          tracks: newTracks,
          // Если добавляем в очередь проигрываемый трек
          ...(track.id === playingTrack?.id && { currentTrackId: track.id }),
        });
      },
    }),
    {
      name: 'ya-player-storage',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        currentBand: state.currentBand,
        currentPreset: state.currentPreset,
        sequenceStatus: state.sequenceStatus,
        sourceDefault: state.sourceDefault,
        volume: state.volume,
      }),
    },
  ),
);
