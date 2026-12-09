import {
  Action,
  Playlist,
  PlaylistDiffEntry,
  ServiceResult,
} from '@shared/types';

import { apiClient } from './config';

// Получение массива kind для пользователя
export const getPlaylistsKinds = (
  signal?: AbortSignal,
  userId?: number,
  addPlaylistWithLikes = true,
) =>
  apiClient
    .get<ServiceResult<number[]>>(`/users/${userId}/playlists/list/kinds`, {
      params: { addPlaylistWithLikes },
      signal,
    })
    .then(r => r.data);

// Получение плейлистов пользователя
export const getPlaylistsByUserIds = (
  signal?: AbortSignal,
  userId?: number,
  kinds?: string,
  mixed = true,
  richTracks = true,
) =>
  apiClient
    .get<ServiceResult<Playlist[]>>(`/users/${userId}/playlists`, {
      params: { kinds, mixed, richTracks },
      signal,
    })
    .then(r => r.data);

// Получение треков по playlistUuid плейлиста
export const getTracksByPlaylistUuidService = (
  signal?: AbortSignal,
  playlistUuid?: string,
) =>
  apiClient
    .get<ServiceResult<Playlist>>(`playlist/${playlistUuid}`, {
      params: {
        resumeStream: false,
        richTracks: true,
      },
      signal,
    })
    .then(r => r.data);

// Создание плейлиста
export const createPlaylistService = (
  signal?: AbortSignal,
  userId?: string,
  title = 'Новый плейлист',
) =>
  apiClient
    .post<ServiceResult<Playlist>>(`users/${userId}/playlists/create`, null, {
      params: {
        title,
        visibility: 'public',
      },
      signal,
    })
    .then(r => r.data);

// Изменение изображения плейлиста
export const updatePlaylistCoverService = async (
  signal?: AbortSignal,
  userId?: string,
  kid?: number,
  image?: string,
) => {
  const formData = new FormData();

  if (image) {
    formData.append('image', {
      uri: image,
      name: 'cover.jpg',
      type: 'image/jpeg',
    } as any);
  }

  const { data } = await apiClient.post(
    `users/${userId}/playlists/${kid}/cover/upload`,
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
      signal,
    },
  );

  return data;
};

// Изменение заголовка  плейлиста
export const updatePlaylistNameService = (
  signal?: AbortSignal,
  userId?: string,
  kid?: number,
  value?: string,
) =>
  apiClient
    .post(`users/${userId}/playlists/${kid}/name`, null, {
      params: {
        value,
      },
      signal,
    })
    .then(r => r.data);

// Удаление плейлиста
export const deletePlaylistService = (
  signal?: AbortSignal,
  userId?: string,
  kid?: number,
) =>
  apiClient
    .post(`users/${userId}/playlists/${kid}/delete`, null, {
      signal,
    })
    .then(r => r.data);

// Изменение содержимого плейлиста
export const upgradePlaylistService = async (
  signal?: AbortSignal,
  params?: {
    userId: string;
    kind: number;
    trackId: string;
    albumId: string;
    revisionPlaylist: number;
    op: Action;
    trackIndexInPlaylist: number;
  },
) => {
  if (!params) return;

  const {
    userId,
    kind,
    trackId,
    albumId,
    revisionPlaylist,
    op,
    trackIndexInPlaylist,
  } = params;

  const diff: Record<Action, PlaylistDiffEntry> = {
    insert: {
      op: 'insert',
      at: trackIndexInPlaylist,
      tracks: [{ id: trackId, albumId }],
    },
    delete: {
      op: 'delete',
      from: trackIndexInPlaylist,
      to: 1,
    },
  };

  const { data } = await apiClient.post(
    `users/${userId}/playlists/${kind}/change-relative`,
    {
      revision: revisionPlaylist,
      diff: JSON.stringify([diff[op]]),
    },
    {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal,
    },
  );

  return data;
};
