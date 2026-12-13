import React from 'react';

import { Text, View } from 'react-native';

import { sliderValueFromVolume } from '@shared/lib';
import { useTheme } from '@shared/theme';
import { FlatListLoop, Slider } from '@shared/ui';

import { EqualizerPreset } from './EqualizerPreset';
import { BANDS, EQUALIZER_LEVEL } from '../config';
import { useRenderStyles } from './Equalizer.styles';

interface EqualizerRenderProps {
  presets: string[];
  volume: number;
  bands: Record<number, number> | null;
  width?: number;

  onSetAudioLevel: (value: number) => void;
  onSetLevel: (index: number, value: number) => void;
}

const EqualizerRenderComponent = ({
  presets,
  volume,
  bands,
  onSetAudioLevel,
  onSetLevel,
  width,
}: EqualizerRenderProps) => {
  const styles = useRenderStyles();
  const { size } = useTheme();

  return (
    <View style={[styles.wrapper, !!width && { width }]}>
      <View style={styles.wrapperPresets}>
        <FlatListLoop
          initialData={presets}
          itemSize={size.height_preset}
          renderItem={({ item }) => <EqualizerPreset preset={item} />}
        />
      </View>

      <View style={styles.wrapperEqualizer}>
        <View style={styles.equalizer}>
          <Slider
            isWidthAuto
            band="уровень"
            initialValue={sliderValueFromVolume(volume)}
            onSlidingComplete={onSetAudioLevel}
          />

          <View style={styles.wrapperLevel}>
            {EQUALIZER_LEVEL.map(item => (
              <Text key={item} style={styles.textLevel}>
                {item}
              </Text>
            ))}
          </View>

          <View style={styles.wrapperBand}>
            {BANDS.map((band, index) => (
              <Slider
                key={band}
                isWidthAuto
                band={band}
                initialValue={bands?.[index] || 0}
                onSlidingComplete={value => onSetLevel(index, value)}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

export const EqualizerRender = React.memo(EqualizerRenderComponent);
