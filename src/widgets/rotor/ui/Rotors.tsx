import React from 'react';

import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

import { useLoadRotors } from '@features/load-rotors';

import { BACKGROUND_SURFACE, RADIUS_PANEL } from '@shared/theme';

import { RotorStation } from './RotorStation';

const RotorsComponent = () => {
  const { stations, currentStationIndex, onLoadStation } = useLoadRotors();

  return (
    <View style={styles.wrapper}>
      {stations.length ? (
        <FlatList
          horizontal
          data={stations}
          renderItem={({ item }) => (
            <RotorStation
              station={item.station}
              currentStationIndex={currentStationIndex}
              onClickStation={onLoadStation}
            />
          )}
        />
      ) : (
        <ActivityIndicator size="large" />
      )}
    </View>
  );
};

export const Rotors = React.memo(RotorsComponent);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: RADIUS_PANEL,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
