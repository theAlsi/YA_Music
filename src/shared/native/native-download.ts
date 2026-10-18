import { NativeModules } from 'react-native';

import { TrackMetadata } from '@shared/types';

const { TrackDownloaderModule } = NativeModules;

export interface TrackDownloadNative {
  downloadTrack(
    url: string,
    defaultName?: string,
    metadata?: TrackMetadata,
  ): void;
}

export const TrackDownload = TrackDownloaderModule as TrackDownloadNative;
