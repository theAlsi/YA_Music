import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { sliderValueFromVolume } from '@shared/lib';
import {
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  HEIGHT_PRESET,
  RADIUS_PANEL,
} from '@shared/theme';
import { FlatListLoop, Slider } from '@shared/ui';

import { EqualizerPreset } from './EqualizerPreset';
import { BANDS, EQUALIZER_LEVEL } from '../config';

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
  return (
    <View style={[styles.wrapper, !!width && { width }]}>
      <View style={styles.wrapperPresets}>
        <FlatListLoop
          initialData={presets}
          itemSize={HEIGHT_PRESET}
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

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: RADIUS_PANEL,
    flexDirection: 'row',
    height: 250,
    overflow: 'hidden',
  },
  wrapperPresets: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    width: 300,
  },
  wrapperEqualizer: {
    paddingVertical: 8,
    overflow: 'hidden',
    paddingRight: 16,
    flex: 1,
  },
  equalizer: {
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  wrapperLevel: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingTop: 4,
    paddingBottom: 24,
  },
  wrapperBand: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  textLevel: {
    color: COLOR_TEXT_SECONDARY,
  },
});
