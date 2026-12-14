import { getLosslessRequestParams, normalizedTrackData } from '@shared/lib';
import {
  ServiceResult,
  Track,
  TrackFileInfo,
  TracksDownload,
} from '@shared/types';

export const transformTracks = async (
  tracks: Track[],
  getFile: (params?: any) => Promise<ServiceResult<TrackFileInfo> | null>,
): Promise<TracksDownload[]> => {
  const result = [];

  for (const track of tracks) {
    const params = getLosslessRequestParams(Number(track.id));

    const url = await getFile(params);

    if (url) {
      const streamUrl = url.result.downloadInfo.url;

      const data = normalizedTrackData(track);

      result.push({
        url: streamUrl,
        name: data.title,
        metadata: data.meta,
      });
    }
  }

  return result;
};
