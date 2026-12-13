import React, { useMemo } from 'react';

import { Image, Pressable, Text, View } from 'react-native';

import { useTheme } from '@shared/theme';

import { useStationStyles } from './Rotors.styles';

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
  const styles = useStationStyles();
  const { size, colors } = useTheme();

  const avatar = useMemo(() => {
    const url = imageUrl?.startsWith('https://')
      ? imageUrl
      : `https://${imageUrl}`;

    return url?.replace('%%', size.rotor);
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
            isActive && {
              experimental_backgroundImage: colors.linear_gradient,
            },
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
