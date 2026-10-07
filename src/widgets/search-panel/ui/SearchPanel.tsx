import React, { useEffect } from 'react';

import { StyleSheet, TextInput, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useSearch } from '@features/search';

import {
  BACKGROUND_SURFACE_2,
  COLOR_ACTIVE,
  COLOR_TEXT_SECONDARY,
} from '@shared/theme';
import { SearchItemTypes } from '@shared/types';
import { IconButton } from '@shared/ui';

const SearchPanelComponent = () => {
  const { resultQuery, query, setQuery, onClearQuery } = useSearch();

  useEffect(() => {
    console.log(resultQuery);

    const filterTracks = resultQuery.filter(
      item => item.type === SearchItemTypes.Track,
    );

    console.log(filterTracks);
  }, [resultQuery]);

  return (
    <View style={styles.searchBox}>
      <Icon name="search-outline" size={16} color={COLOR_TEXT_SECONDARY} />

      <TextInput
        style={styles.input}
        placeholder="Поиск музыки, исполнителей, альбомов..."
        numberOfLines={1}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing" // Кнопка очистки (iOS/macOS стиль)
      />

      {query.length > 0 ? (
        <IconButton
          name="close-circle-outline"
          color={COLOR_ACTIVE}
          size={20}
          onPress={onClearQuery}
        />
      ) : (
        <View style={styles.clear} />
      )}
    </View>
  );
};

export const SearchPanel = React.memo(SearchPanelComponent);

const styles = StyleSheet.create({
  searchBox: {
    height: 32,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 8,
    backgroundColor: BACKGROUND_SURFACE_2,
    borderRadius: 16,
    marginRight: 16,
    gap: 4,
  },
  input: {
    fontSize: 14,
    width: 380,
    borderWidth: 0,
  },
  clear: {
    width: 20,
  },
});
