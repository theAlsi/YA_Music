import React, { useEffect, useState } from 'react';

import { View, StyleSheet, Text, LayoutChangeEvent } from 'react-native';

import { useMusicStore } from '@entities/music';

import { useSelectBand } from '@features/select-band';
import { useSelectVolume } from '@features/select-volume';

import { normalizedVolume, sliderValueFromVolume } from '@shared/lib';
import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';
import {
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  HEIGHT_PRESET,
} from '@shared/theme';
import { FlatListLoop, Slider } from '@shared/ui';

import { BANDS, EQUALIZER_LEVEL } from '../config';
import { EqualizerPreset } from './EqualizerPreset';

interface EqualizerProps {
  onLayout?: (event: LayoutChangeEvent) => void;
}

const EqualizerComponent = ({ onLayout }: EqualizerProps) => {
  const presets = useMusicStore(s => s.presets);

  const [bands, setBands] = useState<Record<number, number> | null>(null);

  const { selectBand, currentPreset } = useSelectBand();

  const { setVolume, volume } = useSelectVolume();

  useEffect(() => {
    const loadBands = async () => {
      if (!currentPreset) {
        const bandsStorage = await getFieldFromStorage<Record<number, number>>(
          'currentBand',
        );

        setBands(bandsStorage);

        return;
      }

      const getBands = VLCPlayer.getPresetBands(currentPreset) as {
        amplification: number;
      }[];

      const bandPreset = getBands.reduce(
        (acc, band, index) => ({ ...acc, [index]: band.amplification }),
        {},
      );

      setBands(bandPreset);
    };

    loadBands();
  }, [currentPreset]);

  const handleSetLevel = (index: number, value: number) => {
    selectBand(index, value);
  };

  const handleSetAudioLevel = (value: number) => {
    setVolume(normalizedVolume(value));
  };

  return (
    <View style={styles.wrapper} onLayout={onLayout}>
      <View style={styles.wrapperPresets}>
        <FlatListLoop
          initialData={presets}
          itemSize={HEIGHT_PRESET}
          renderItem={({ item }) => (
            <View style={styles.wrapperPresetItem}>
              <EqualizerPreset preset={item} />
            </View>
          )}
        />
      </View>

      <View style={styles.wrapperEqualizer}>
        <View style={styles.equalizer}>
          <Slider
            isWidthAuto
            band="уровень"
            initialValue={sliderValueFromVolume(volume)}
            onSlidingComplete={handleSetAudioLevel}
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
                onSlidingComplete={value => handleSetLevel(index, value)}
              />
            ))}
          </View>
        </View>
      </View>

      <View />
    </View>
  );
};

export const Equalizer = React.memo(EqualizerComponent);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
    flexDirection: 'row',
    height: 250,
    overflow: 'hidden',
  },
  wrapperPresets: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    width: 300,
  },
  wrapperPresetItem: {
    flex: 1,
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
  textLevel: {
    color: COLOR_TEXT_SECONDARY,
  },
  wrapperBand: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});
