import React, { useEffect, useState } from 'react';

import { View, StyleSheet, Text } from 'react-native';

import { useMusicStore } from '@entities/music';

import { useSelectBand } from '@features/select-band';
import { useSelectVolume } from '@features/select-volume';

import { normalizedVolume, useAnchorOverlay } from '@shared/lib';
import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';
import {
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';
import { Layout } from '@shared/types';
import { IconButton } from '@shared/ui';

import { EqualizerRender } from './EqualizerRender';

interface EqualizerProps {
  layout: Layout;
}

const EqualizerComponent = ({ layout }: EqualizerProps) => {
  const presets = useMusicStore(s => s.presets);

  const { ref, open } = useAnchorOverlay();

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

  const handleShowEqualizer = () => {
    open(
      () => (
        <EqualizerRender
          presets={presets}
          volume={volume}
          bands={bands}
          width={750}
          onSetAudioLevel={handleSetAudioLevel}
          onSetLevel={handleSetLevel}
        />
      ),
      { placement: 'top-end', closeOnOutsidePress: true },
    );
  };

  return layout.width < 1050 || layout.height < 850 ? (
    <View ref={ref} style={styles.collapse}>
      <Text style={styles.collapseText}>Эквалайзер</Text>

      <IconButton
        name="chevron-up-outline"
        color={COLOR_TEXT_SECONDARY}
        size={20}
        onPress={handleShowEqualizer}
      />
    </View>
  ) : (
    <EqualizerRender
      presets={presets}
      volume={volume}
      bands={bands}
      onSetAudioLevel={handleSetAudioLevel}
      onSetLevel={handleSetLevel}
    />
  );
};

export const Equalizer = React.memo(EqualizerComponent);

const styles = StyleSheet.create({
  collapse: {
    backgroundColor: BACKGROUND_SURFACE,
    height: 24,
    borderRadius: RADIUS_PANEL,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  collapseText: {
    color: COLOR_TEXT_SECONDARY,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
