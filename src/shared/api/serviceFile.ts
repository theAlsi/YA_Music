import { ServiceResult, TrackDownloadInfo, TrackFileInfo } from '@shared/types';

import { apiClient } from './config';

export const getDownloadInfo = (signal?: AbortSignal, trackId?: string) =>
  apiClient
    .get<ServiceResult<TrackDownloadInfo[]>>(
      `/tracks/${trackId}/download-info`,
      { signal },
    )
    .then(r => r.data);

export const getFileInfo = (signal?: AbortSignal, params?: any) =>
  apiClient
    .get<ServiceResult<TrackFileInfo>>('/get-file-info', {
      params,
      signal,
    })
    .then(r => r.data);
