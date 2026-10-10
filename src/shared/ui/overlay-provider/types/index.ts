export type AnchorRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Placement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';

export type OverlayItem = {
  id: string;
  anchor?: AnchorRect;
  placement?: Placement;
  onClose?: () => void;
  closeOnOutsidePress?: boolean;
  render: (args: { close: () => void }) => React.ReactNode;
};

export type OverlayContextValue = {
  show: (item: Omit<OverlayItem, 'id'>) => string;
  hide: (id: string) => void;
  hideAll: () => void;
};
