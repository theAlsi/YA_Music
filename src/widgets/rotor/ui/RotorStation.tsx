import { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { COLOR_BUTTON, COLOR_TEXT_BASE, RADIUS_PANEL } from '@shared/theme';
import { Station } from '@shared/types';
import { DEFAULT_SIZE_AVATAR } from '@shared/ui/track-small/config';

interface RotorStationProps {
  station: Station;
}

export function RotorStation({ station }: RotorStationProps) {
  const avatar = useMemo(
    () =>
      `https://${station?.icon?.imageUrl?.replace('%%', DEFAULT_SIZE_AVATAR)}`,
    [station?.icon?.imageUrl],
  );

  return (
    <View style={styles.wrapperItem}>
      <Image source={{ uri: avatar }} style={styles.image} />

      <Text style={styles.name}>{station.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapperItem: {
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
