import React from 'react';

import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useLoadRotors } from '@features/load-rotors';

import {
  BACKGROUND_SURFACE,
  RADIUS_PANEL,
  WIDTH_ROTOR_STATION,
} from '@shared/theme';
import { FlatListLoop } from '@shared/ui';

import { RotorStation } from './RotorStation';

const RotorsComponent = () => {
  const { stations, currentStationIndex, indexStart, onLoadStation } =
    useLoadRotors();

  return (
    <View style={styles.wrapper}>
      {stations.length ? (
        <FlatListLoop
          horizontal={true}
          initialData={stations}
          itemSize={WIDTH_ROTOR_STATION}
          scrollToIndexFromStart={indexStart}
          renderItem={({ item }) => (
            <RotorStation
              index={item.idForFrom!}
              imageUrl={item.icon.imageUrl}
              name={item.name}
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
