import React, { useMemo } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useSelectBand } from '@features/select-band';

import { COLOR_BUTTON, HEIGHT_PRESET, LINEAR_GRADIENT } from '@shared/theme';

import { PresetsTranslate } from '../config';

interface EqualizerPresetProps {
  preset: string;
}

const EqualizerPresetComponent = ({ preset }: EqualizerPresetProps) => {
  const { currentPreset, selectPreset } = useSelectBand();

  const isActive = useMemo(
    () => preset === (currentPreset || 'Default'),
    [preset, currentPreset],
  );

  const activeStyle = {
    ...styles.text,
    color: isActive ? 'white' : '#9aa4c0',
  };

  const handleClickPreset = () => {
    selectPreset(preset);
  };

  return (
    <View style={styles.wrapperPresetItem}>
      <Pressable onPress={handleClickPreset}>
        <View style={styles.wrapper}>
          <View
            style={[
              styles.preset,
              isActive && { experimental_backgroundImage: LINEAR_GRADIENT },
            ]}
          >
            <Text style={activeStyle}>
              {PresetsTranslate?.[preset] || preset}
            </Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
};

export const EqualizerPreset = React.memo(EqualizerPresetComponent);

const styles = StyleSheet.create({
  wrapper: {
    height: HEIGHT_PRESET,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  wrapperPresetItem: {
    flex: 1,
  },
  preset: {
    backgroundColor: COLOR_BUTTON,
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
