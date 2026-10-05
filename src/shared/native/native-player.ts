import { NativeEventEmitter, NativeModules } from 'react-native';

const { VLCPlayerModule } = NativeModules;

export const VLCPlayerEmitter = new NativeEventEmitter(VLCPlayerModule);

export interface VLCPlayerNative {
  initialize(): void;
  play(url: string): void;
  pause(): void;
  stop(): void;
  resume(): void;
  setEqualizerPreset(presetName: string): Promise<void>;
  setEqualizerBand(bandIndex: number, gain: number): Promise<void>;
  disableEqualizer: void;
  getEqualizerPresets(): Promise<string[]>;
  getPresetBands(
    presetName: string,
  ): { frequency: number; amplification: number }[];
  getPosition(): Promise<number>;
  getDuration(): Promise<number>;
  seek(positionMs: number): Promise<void>;
  downloadTrack(urlString: string, toPath: string): Promise<void>;
  getVolume(): Promise<{ volume: number; mute: boolean }>;
  setVolume(volume: number): Promise<void>;
}

export const VLCPlayer = VLCPlayerModule as VLCPlayerNative;
