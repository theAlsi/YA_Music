import { Playlist, ServiceResult } from '@shared/types';

import { apiClient } from './config';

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
    .post(`users/${userId}/playlists/create`, null, {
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
