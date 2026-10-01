import { requireNativeComponent, ViewProps } from 'react-native';

export interface VLCVideoProps extends ViewProps {
  source?: string;
}

const VLCVideoNative = requireNativeComponent<VLCVideoProps>('VLCVideoView');

export const VLCVideo = (props: VLCVideoProps) => {
  return <VLCVideoNative {...props} />;
};
