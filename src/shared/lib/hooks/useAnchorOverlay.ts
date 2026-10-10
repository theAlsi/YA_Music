// useAnchorOverlay.ts
import { useCallback, useRef } from 'react';

import { View } from 'react-native';

import { Placement, useOverlay } from '@shared/ui';

type ShowOptions = {
  placement?: Placement;
  closeOnOutsidePress?: boolean;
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
        overlay.show({
          anchor: { x, y, width, height },
          render,
          ...options,
        });
      });
    },
    [overlay],
  );

  return { ref, open };
}
