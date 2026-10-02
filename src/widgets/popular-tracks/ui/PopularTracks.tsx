import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import {
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';

const PopularTracksComponent = () => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Популярные треки</Text>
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
  },
  title: {
    color: COLOR_TEXT_SECONDARY,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
