import React, { useMemo } from 'react';

import { Pressable, Text, View } from 'react-native';

import { useSelectBand } from '@features/select-band';

import { useTheme } from '@shared/theme';

import { PresetsTranslate } from '../config';
import { usePresetStyles } from './Equalizer.styles';

interface EqualizerPresetProps {
  preset: string;
}

const EqualizerPresetComponent = ({ preset }: EqualizerPresetProps) => {
  const styles = usePresetStyles();
  const { colors } = useTheme();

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
              isActive && {
                experimental_backgroundImage: colors.linear_gradient,
              },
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
