import { StyleSheet, View } from 'react-native';

import { Equalizer } from '@widgets/equalizer';
import { PlayPanel } from '@widgets/play-panel';
import { PlayList } from '@widgets/playlist';
import { Rotors } from '@widgets/rotor';
import { TrackList } from '@widgets/tracklist';

import { BACKGROUND_BASE, BACKGROUND_SURFACE } from '@shared/theme';

export function HomePage() {
  return (
    <View style={styles.container}>
      <TrackList />

      <View style={styles.wrapperAdditional}>
        <Rotors />

        <PlayList />

        <View style={styles.wrapperCenter}>
          <View style={styles.wrapperLeft}>
            <View style={styles.fullInform} />

            <Equalizer />
          </View>

          <View style={styles.fullInform} />
        </View>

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
  wrapperCenter: {
    flex: 1,
    flexDirection: 'row',
    gap: 16,
  },
  wrapperAdditional: {
    flex: 1,
    gap: 16,
  },
  wrapperLeft: {
    gap: 16,
  },
  fullInform: {
    flex: 1,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
  },
});
