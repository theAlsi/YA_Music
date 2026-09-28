import { FlatList, StyleSheet, View } from 'react-native';

import { useLoadTracks } from '@features/load-tracks';

import { BACKGROUND_SURFACE } from '@shared/theme';

import { TrackListItem } from './TrackListItem';

export function TrackList() {
  const { tracks } = useLoadTracks();

  return (
    <View style={styles.tracklist}>
      <FlatList
        data={tracks}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <TrackListItem track={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tracklist: {
    width: 300,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
  },
});
