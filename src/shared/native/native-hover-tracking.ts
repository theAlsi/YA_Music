import { requireNativeComponent, ViewProps } from 'react-native';

export type HoverChangedEvent = {
  nativeEvent: {
    isHovering: boolean;
  };
};

export interface HoverTrackingViewProps extends ViewProps {
  onHoverChanged?: (event: HoverChangedEvent) => void;
}

export const HoverTrackingView =
  requireNativeComponent<HoverTrackingViewProps>('HoverTrackingView');
