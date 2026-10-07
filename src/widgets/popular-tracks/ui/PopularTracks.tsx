import React from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import { useLoadPopularTracks } from '@features/load-popular-tracks';

import { TrackListItem } from '@widgets/track-list-item';

import {
  BACKGROUND_BASE,
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';

const PopularTracksComponent = () => {
  const { popularTracks } = useLoadPopularTracks();

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Популярные треки</Text>

      <FlatList
        data={popularTracks}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.wrapperItem}>
            <TrackListItem
              track={item}
              index={index + 1}
              isSaveCurrentTrack={false}
            />
          </View>
        )}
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
