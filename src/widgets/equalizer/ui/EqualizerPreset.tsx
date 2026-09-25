import { useMemo } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useSelectBand } from '@features/select-band';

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
    color: isActive ? 'white' : '#898989',
  };

  const handleClickPreset = () => {
    selectPreset(preset);
  };

  return (
    <Pressable onPress={handleClickPreset}>
      <View style={styles.wrapper}>
        <Text style={activeStyle}>{PresetsTranslate?.[preset] || preset}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginVertical: 4,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    cursor: 'pointer',
  },
  text: {
    color: '#898989',
  },
});
