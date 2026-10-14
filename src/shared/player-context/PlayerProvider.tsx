import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import { VLCPlayerEmitter } from '@shared/native';

interface PlayerProviderProps {
  children: ReactNode;
}

interface PlayerContextType {
  isPlaying: boolean;
  duration: number;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export const PlayerProvider: React.FC<PlayerProviderProps> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const subState = VLCPlayerEmitter.addListener(
      'onPlayerStateChanged',
      event => {
        setIsPlaying(prev => {
          if (prev === event.isPlaying) return prev;
          return event.isPlaying;
        });
        setDuration(event.duration);
      },
    );

    return () => {
      subState.remove();
    };
  }, []);

  return (
    <PlayerContext.Provider value={{ isPlaying, duration }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = (): PlayerContextType => {
  const context = useContext(PlayerContext);

  if (context === null) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }

  return context;
};
