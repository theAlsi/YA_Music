import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useMusicStore } from '@entities/music';

// import { useLoadPlaylist } from '@features/load-playlists';

import { Equalizer } from '@widgets/equalizer';
import { PlayPanel } from '@widgets/play-panel';
import { PlayList } from '@widgets/playlist';
import { Rotors } from '@widgets/rotor';
import { TrackList } from '@widgets/tracklist';

import { BACKGROUND_BASE } from '@shared/theme';

export function HomePage() {
  const playlists = useMusicStore(s => s.playlists);

  return (
    <View style={styles.container}>
      {playlists.length ? (
        <TrackList playlist={playlists[0]} />
      ) : (
        <ActivityIndicator size="large" />
      )}

      <View style={styles.wrapperAdditional}>
        <Rotors />

        <PlayList />

        <View style={styles.fullInform} />

        <Equalizer />

        <PlayPanel />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BACKGROUND_BASE,
    padding: 16,
    gap: 16,
  },
  wrapperAdditional: {
    flex: 1,
    gap: 16,
  },
  fullInform: {
    flex: 1,
    backgroundColor: '#282c34',
    borderRadius: 16,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
  },
});
