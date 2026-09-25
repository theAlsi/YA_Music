import { View, FlatList, Text } from 'react-native';

import { useMusicStore } from '@entities/music';

export function Equalizer() {
  const presets = useMusicStore(s => s.presets);

  return (
    <View>
      <View />

      <View>
        <FlatList
          data={presets}
          renderItem={({ item }) => <Text>{item}</Text>}
        />
      </View>
    </View>
  );
}
