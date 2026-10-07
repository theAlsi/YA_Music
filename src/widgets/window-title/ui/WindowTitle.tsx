import React from 'react';

import { Image, StyleSheet, Text, TextInput, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import {
  BACKGROUND_BASE,
  BACKGROUND_SURFACE,
  BACKGROUND_SURFACE_2,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
} from '@shared/theme';

const WindowTitleComponent = () => {
  return (
    <View style={styles.container}>
      <View style={styles.wrapperTitle}>
        <Image
          source={require('@shared/assets/logo.png')}
          style={styles.image}
        />

        <Text style={styles.textTitle}>YA Music</Text>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Поиск музыки, исполнителей, альбомов..."
          numberOfLines={1}
          //   value={query}
          //   onChangeText={setQuery}
          clearButtonMode="while-editing" // Кнопка очистки (iOS/macOS стиль)
        />

        <Icon
          style={styles.icon}
          name="search-outline"
          size={16}
          color={COLOR_TEXT_SECONDARY}
        />
      </View>
    </View>
  );
};

export const WindowTitle = React.memo(WindowTitleComponent);

const styles = StyleSheet.create({
  container: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 90,
    flexDirection: 'row',
    experimental_backgroundImage: `linear-gradient(135deg, ${BACKGROUND_BASE}, ${BACKGROUND_SURFACE})`,
  },
  wrapperTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  image: {
    width: 36,
    height: 36,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
    fontWeight: 'bold',
  },
  searchBox: {
    height: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  icon: {
    position: 'absolute',
    left: 26,
  },
  input: {
    height: 32,
    backgroundColor: BACKGROUND_SURFACE_2,
    borderRadius: 16,
    paddingLeft: 36,
    fontSize: 14,
    paddingTop: 6,
    width: 380,
    // borderWidth: 1,
    // borderColor: '#d2d2d7',
    // Тень для большей схожести с системным полем
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 1 },
    // shadowOpacity: 0.05,
    // shadowRadius: 2,
  },
});
