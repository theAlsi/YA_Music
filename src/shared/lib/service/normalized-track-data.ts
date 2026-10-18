import { Track, TrackMetadata } from '@shared/types';

export const normalizedTrackData = (
  track: Track,
): { title: string; meta: TrackMetadata } => {
  const name = `${track.title}_${track.artists[0].name}`;

  const metaData: TrackMetadata = {
    artist: track?.artists?.[0]?.name,
    album: track?.albums?.[0]?.title,
    composer: track?.artists?.[0]?.name,
    year: track?.albums?.[0]?.year,
  };

  return {
    title:
      name
        .trim()
        .replace(/\s+/g, '_')
        .replace(/[\/:*?"<>|]/g, '') + '.m4a',
    meta: metaData,
  };
};
