// useAnchorOverlay.ts
import { useCallback, useRef } from 'react';

import { View } from 'react-native';

import { Placement, useOverlay } from '@shared/ui';

type ShowOptions = {
  placement?: Placement;
  closeOnOutsidePress?: boolean;
  isAnchor?: boolean;
  onClose?: () => void;
};

export function useAnchorOverlay() {
  const overlay = useOverlay();
  const ref = useRef<View>(null);

  const open = useCallback(
    (
      render: (args: { close: () => void }) => React.ReactNode,
      options: ShowOptions = {},
    ) => {
      ref.current?.measureInWindow((x, y, width, height) => {
        overlay.hideAll();

        overlay.show({
          anchor: options?.isAnchor ? { x, y, width, height } : undefined,
          render,
          ...options,
        });
      });
    },
    [overlay],
  );

  const onClose = useCallback(() => overlay.hideAll(), [overlay]);

  return { ref, open, onClose };
}
