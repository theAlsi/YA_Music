import { NativeModules } from 'react-native';

import { TracksDownload } from '@shared/types';

const { TrackDownloaderModule } = NativeModules;

export interface TrackDownloadNative {
  downloadTracks(tracks: TracksDownload[]): void;
}

export const TrackDownload = TrackDownloaderModule as TrackDownloadNative;
