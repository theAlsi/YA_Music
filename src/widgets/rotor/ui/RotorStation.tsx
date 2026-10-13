import React, { useMemo } from 'react';

import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  COLOR_BUTTON,
  COLOR_TEXT_BASE,
  LINEAR_GRADIENT,
  RADIUS_PANEL,
  ROTOR_SIZE,
  WIDTH_ROTOR_STATION,
} from '@shared/theme';

interface RotorStationProps {
  index: string;
  imageUrl?: string;
  name: string;
  currentStationIndex: string | null;
  onClickStation?: (stationId: string) => void;
}

const RotorStationComponent = ({
  index,
  imageUrl,
  name,
  currentStationIndex,
  onClickStation,
}: RotorStationProps) => {
  const avatar = useMemo(() => {
    const url = imageUrl?.startsWith('https://')
      ? imageUrl
      : `https://${imageUrl}`;

    return url?.replace('%%', ROTOR_SIZE);
  }, [imageUrl]);

  const isActive = useMemo(
    () => index === currentStationIndex,
    [currentStationIndex, index],
  );

  const handleClickStation = () => {
    onClickStation?.(index);
  };

  return (
    <Pressable onPress={handleClickStation}>
      <View style={styles.container}>
        <View
          style={[
            styles.wrapperItem,
            isActive && { experimental_backgroundImage: LINEAR_GRADIENT },
          ]}
        >
          <Image source={{ uri: avatar }} style={styles.image} />

          <Text style={styles.name} numberOfLines={2}>
            {name}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export const RotorStation = React.memo(RotorStationComponent);

const styles = StyleSheet.create({
  container: {
    height: 40,
    paddingHorizontal: 4,
  },
  wrapperItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR_BUTTON,
    borderRadius: RADIUS_PANEL,
    paddingHorizontal: 8,
    gap: 8,
    cursor: 'pointer',
    width: WIDTH_ROTOR_STATION,
    height: '100%',
    overflow: 'hidden',
  },
  image: {
    height: 20,
    aspectRatio: 1 / 1,
  },
  name: {
    color: COLOR_TEXT_BASE,
    fontSize: 12,
  },
});
