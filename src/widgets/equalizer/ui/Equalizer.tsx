import { useEffect, useState } from 'react';

import { View, FlatList, Text, StyleSheet } from 'react-native';

import { useMusicStore } from '@entities/music';

import { useSelectBand } from '@features/select-band';

import { Slider } from '@shared/components';
import { getFieldFromStorage } from '@shared/storage';

import { BANDS } from '../config';

export function Equalizer() {
  const presets = useMusicStore(s => s.presets);

  const [bands, setBands] = useState<Record<number, number> | null>(null);

  const { selectBand } = useSelectBand();

  useEffect(() => {
    const loadBands = async () => {
      const bandsStorage = await getFieldFromStorage<Record<number, number>>(
        'currentBand',
      );

      setBands(bandsStorage);
    };

    loadBands();
  }, []);

  const handleSetLevel = (index: number, value: number) => {
    selectBand(index, value);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.presets}>
        <FlatList
          data={presets}
          renderItem={({ item }) => <Text>{item}</Text>}
        />
      </View>

      <View style={styles.equalizer}>
        {BANDS.map((band, index) => (
          <Slider
            key={band}
            band={band}
            initialValue={bands?.[index] || 0}
            onSlidingComplete={value => handleSetLevel(index, value)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#282c34',
    borderRadius: 16,
    flexDirection: 'row',
    height: 250,
  },
  presets: {},
  equalizer: {
    flex: 1,
    flexDirection: 'row',
  },
});
