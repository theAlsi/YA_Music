import { useMemo } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useSelectBand } from '@features/select-band';

import { COLOR_BUTTON, LINEAR_GRADIENT } from '@shared/theme';

import { PresetsTranslate } from '../config';

interface EqualizerPresetProps {
  preset: string;
}

export function EqualizerPreset({ preset }: EqualizerPresetProps) {
  const { currentPreset, selectPreset } = useSelectBand();

  const isActive = useMemo(
    () => preset === (currentPreset || 'Default'),
    [preset, currentPreset],
  );

  const activeStyle = {
    ...styles.text,
    color: isActive ? 'white' : '#9aa4c0',
  };

  const wrapperStyle = {
    ...styles.wrapper,
    ...(isActive
      ? {
          experimental_backgroundImage: LINEAR_GRADIENT,
        }
      : {
          backgroundColor: COLOR_BUTTON,
        }),
  };

  const handleClickPreset = () => {
    selectPreset(preset);
  };

  return (
    <Pressable onPress={handleClickPreset}>
      <View style={wrapperStyle}>
        <Text style={activeStyle}>{PresetsTranslate?.[preset] || preset}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 4,
    marginHorizontal: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    cursor: 'pointer',
  },
  text: {
    color: '#e6eaf2',
  },
});
