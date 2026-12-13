import React from 'react';

import { ActivityIndicator, View } from 'react-native';

import { useLoadRotors } from '@features/load-rotors';

import { useTheme } from '@shared/theme';
import { FlatListLoop } from '@shared/ui';

import { useStyles } from './Rotors.styles';
import { RotorStation } from './RotorStation';

const RotorsComponent = () => {
  const styles = useStyles();
  const { size } = useTheme();

  const { stations, currentStationIndex, indexStart, onLoadStation } =
    useLoadRotors();

  return (
    <View style={styles.wrapper}>
      {stations.length ? (
        <FlatListLoop
          horizontal={true}
          initialData={stations}
          itemSize={size.width_rotor_station}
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
