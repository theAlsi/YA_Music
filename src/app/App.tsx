import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useLoadAccount } from '@features/account';
import { usePlay } from '@features/player';

import { HomePage } from '@pages/home';

import { PlayerProvider } from '@shared/player-context';

function PlayManager() {
  usePlay();

  return null;
}

export function App() {
  useLoadAccount();

  return (
    <SafeAreaProvider>
      <PlayerProvider>
        <PlayManager />

        <HomePage />
      </PlayerProvider>
    </SafeAreaProvider>
  );
}
