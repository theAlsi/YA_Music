import { useCallback, useMemo, useRef } from 'react';

import { View } from 'react-native';

import { Placement, useOverlay } from '@shared/ui';

type ShowOptions = {
  placement?: Placement;
  closeOnOutsidePress?: boolean;
  onClose?: () => void;
};

interface ArgsRender {
  id: string;
  close: () => void;
}

export function useAnchorOverlay() {
  const overlay = useOverlay();
  const ref = useRef<View>(null);

  const isOverlay = useMemo(() => overlay.isOverlay, [overlay]);

  const open = useCallback(
    (
      render: (args: ArgsRender) => React.ReactNode,
      options: ShowOptions = {},
    ) => {
      if (!ref.current) {
        overlay.show({
          anchor: undefined,
          render,
          ...options,
        });

        return;
      }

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

  const hide = useCallback((id: string) => overlay.hide(id), [overlay]);

  return { ref, open, hide, isOverlay };
}
