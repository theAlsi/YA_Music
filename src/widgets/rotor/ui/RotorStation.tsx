import { useMemo } from 'react';

import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  COLOR_BUTTON,
  COLOR_TEXT_BASE,
  LINEAR_GRADIENT,
  RADIUS_PANEL,
} from '@shared/theme';
import { Station } from '@shared/types';
import { DEFAULT_SIZE_AVATAR } from '@shared/ui/track-small/config';

interface RotorStationProps {
  station: Station;
  currentStationIndex: string | null;
  onClickStation?: (stationId: string) => void;
}

export function RotorStation({
  station,
  currentStationIndex,
  onClickStation,
}: RotorStationProps) {
  const avatar = useMemo(
    () =>
      `https://${station?.icon?.imageUrl?.replace('%%', DEFAULT_SIZE_AVATAR)}`,
    [station?.icon?.imageUrl],
  );

  const isActive = useMemo(
    () => `${station.id.type}:${station.id.tag}` === currentStationIndex,
    [currentStationIndex, station],
  );

  const activeStyle = {
    ...styles.wrapperItem,
    ...(isActive && {
      experimental_backgroundImage: LINEAR_GRADIENT,
    }),
  };

  const handleClickStation = () => {
    onClickStation?.(`${station.id.type}:${station.id.tag}`);
  };

  return (
    <Pressable onPress={handleClickStation}>
      <View style={activeStyle}>
        <Image source={{ uri: avatar }} style={styles.image} />

        <Text style={styles.name}>{station.name}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapperItem: {
    // experimental_backgroundImage: 'linear-gradient(135deg, #4f88ff, #a855f7)',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR_BUTTON,
    borderRadius: RADIUS_PANEL,
    height: 32,
    paddingHorizontal: 24,
    gap: 8,
    cursor: 'pointer',
    marginHorizontal: 4,
  },
  image: {
    height: 20,
    aspectRatio: 1 / 1,
  },
  name: {
    color: COLOR_TEXT_BASE,
  },
});
