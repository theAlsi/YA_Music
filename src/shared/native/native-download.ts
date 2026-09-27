import { NativeModules } from 'react-native';

const { TrackDownloaderModule } = NativeModules;

export interface TrackDownloadNative {
  downloadTrack(url: string, defaultName?: string): void;
}

export const TrackDownload = TrackDownloaderModule as TrackDownloadNative;
