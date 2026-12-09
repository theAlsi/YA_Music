import { PopularTracksService, ServiceResult } from '@shared/types';

import { apiClient } from './config';

// Получение треков артиста по ID
export const getPopularTracksService = (
  signal?: AbortSignal,
  artistId?: string,
) =>
  apiClient
    .get<ServiceResult<PopularTracksService>>(`/artists/${artistId}/tracks`, {
      signal,
    })
    .then(r => r.data);
