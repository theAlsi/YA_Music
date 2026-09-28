import { FlatList, StyleSheet, View } from 'react-native';

import { BACKGROUND_SURFACE } from '@shared/theme';
import { Playlist } from '@shared/types';

import { TrackListItem } from './TrackListItem';

interface TrackListProps {
  playlist: Playlist;
}

export function TrackList({ playlist }: TrackListProps) {
  return (
    <View style={styles.tracklist}>
      <FlatList
        data={playlist.tracks}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <TrackListItem track={item.track} />}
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
