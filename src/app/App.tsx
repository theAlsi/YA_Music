import { SafeAreaProvider } from 'react-native-safe-area-context';

import { usePlay } from '@features/player';

import { HomePage } from '@pages/home';

import { PlayerProvider } from '@shared/player-context';
import { OverlayProvider } from '@shared/ui';

function PlayManager() {
  usePlay();

  return null;
}

export function App() {
  return (
    <SafeAreaProvider>
      <PlayerProvider>
        <OverlayProvider>
          <PlayManager />

          <HomePage />
        </OverlayProvider>
      </PlayerProvider>
    </SafeAreaProvider>
  );
}
