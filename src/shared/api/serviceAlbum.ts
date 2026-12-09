import {
  Album,
  AlbumsByArtistService,
  SearchMixed,
  ServiceItems,
  ServiceResult,
} from '@shared/types';

import { apiClient } from './config';

// Получение треков по id альбома
export const getTracksByAlbumIdService = (
  signal?: AbortSignal,
  albumId?: number,
) =>
  apiClient
    .get<ServiceResult<Album>>(`albums/${albumId}/with-tracks`, {
      params: {
        resumeStream: false,
        richTracks: true,
        withListeningFinished: true,
      },
      signal,
    })
    .then(r => r.data);

// Получение альбомов артиста по ID
export const getAlbumByArtistIdService = (
  signal?: AbortSignal,
  artistId?: string,
) =>
  apiClient
    .get<ServiceItems<AlbumsByArtistService[]>>(
      `/artists/${artistId}/blocks/artist-albums`,
      { signal },
    )
    .then(r => r.data);

export const getSearchMixedService = (
  signal?: AbortSignal,
  text?: string,
  size = 50,
) =>
  apiClient
    .get<ServiceResult<SearchMixed>>(`/search/instant/mixed`, {
      params: {
        text,
        type: 'album,artist,playlist,track',
        page: 0,
        pageSize: size,
        withLikesCount: true,
        withBestResults: true,
      },
      signal,
    })
    .then(r => r.data);
