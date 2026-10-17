import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import { OverlayContextValue, OverlayItem } from '../types';
import { OverlayHost } from './OverlayHost';

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function useOverlay() {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error('useOverlay must be used within <OverlayProvider>');
  return ctx;
}

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<OverlayItem | null>(null);
  const counter = useRef(0);

  const hide = useCallback((id?: string) => {
    if (!id) {
      setItem(null);
      return;
    }
    setItem(prev => (prev && prev.id === id ? null : prev));
  }, []);

  const show = useCallback<OverlayContextValue['show']>(itemNext => {
    const id = `overlay-${++counter.current}`;
    setItem({ ...itemNext, id });

    return id;
  }, []);

  const value = useMemo(
    () => ({
      show,
      hide,
      isOverlay: Boolean(item),
    }),
    [show, hide, item],
  );

  return (
    <OverlayContext.Provider value={value}>
      {children}

      <OverlayHost
        item={item}
        onClose={() => {
          item?.onClose?.();
          setItem(null);
        }}
      />
    </OverlayContext.Provider>
  );
}
