import React, { useMemo } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useLoadPopularTracks } from '@features/load-popular-tracks';

import { TracksFlatList } from '@widgets/tracks-flat-list';

import {
  BACKGROUND_BASE,
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';

const PopularTracksComponent = () => {
  const { track, popularTracks } = useLoadPopularTracks();

  const indexToScroll = useMemo(
    () => popularTracks.findIndex(item => item.id === track?.id),
    [track, popularTracks],
  );

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Популярные треки</Text>

      <TracksFlatList
        isIndex
        indexToScroll={indexToScroll}
        tracks={popularTracks}
      />
    </View>
  );
};

export const PopularTracks = React.memo(PopularTracksComponent);

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: RADIUS_PANEL,
    backgroundColor: BACKGROUND_SURFACE,
    flex: 1,
    padding: RADIUS_PANEL,
    experimental_backgroundImage: `linear-gradient(135deg, ${BACKGROUND_SURFACE}, ${BACKGROUND_BASE})`,
  },
  wrapperItem: {
    flex: 1,
  },
  title: {
    color: COLOR_TEXT_SECONDARY,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
