import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  FlatList,
  ListRenderItem,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ViewToken,
} from 'react-native';

interface FlatListLoopProps<ItemT = any> {
  initialData: ItemT[];
  itemSize: number;
  horizontal?: boolean;
  scrollToIndexFromStart?: number;
  renderItem: ListRenderItem<ItemT> | null;
}

/**
 * Компонента с зацикливанием scroll
 * По достижении конца скроллинга происходит мутация данных, данные с конца переписываются в начало и наоборот
 */

const FlatListLoopComponent = <ItemT,>({
  initialData,
  itemSize,
  renderItem,
  horizontal = false,
  scrollToIndexFromStart = 0,
}: FlatListLoopProps<ItemT>) => {
  const flatListRef = useRef<FlatList<ItemT>>(null);
  const dataRef = useRef(initialData);
  const isMutatingRef = useRef(false);
  const offsetRef = useRef(0);

  const [data, setData] = useState(initialData);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const showsScrollIndicator = useMemo(
    () =>
      horizontal
        ? { showsHorizontalScrollIndicator: false }
        : { showsVerticalScrollIndicator: false },
    [horizontal],
  );

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const coord = horizontal ? 'x' : 'y';

      offsetRef.current = event.nativeEvent.contentOffset[coord];
    },
    [],
  );

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (isMutatingRef.current || !viewableItems.length) return;

      const firstIndex = viewableItems[0].index!;
      const lastIndex = viewableItems[viewableItems.length - 1].index!;
      const dataLength = dataRef.current.length;

      if (lastIndex >= dataLength - 1) {
        isMutatingRef.current = true;
        // мутация массива...
        setData(prev => {
          const [first, ...rest] = prev;

          return [...rest, first];
        });

        requestAnimationFrame(() => {
          flatListRef.current?.scrollToOffset({
            offset: offsetRef.current - itemSize,
            animated: false,
          });
          isMutatingRef.current = false;
        });
      }
      if (firstIndex <= 0) {
        isMutatingRef.current = true;
        // обратная мутация...
        setData(prev => {
          const last = prev[prev.length - 1];
          const rest = prev.slice(0, -1);

          return [last, ...rest];
        });

        requestAnimationFrame(() => {
          flatListRef.current?.scrollToOffset({
            offset: offsetRef.current + itemSize,
            animated: false,
          });
          isMutatingRef.current = false;
        });
      }
    },
  ).current;

  return (
    <FlatList
      ref={flatListRef}
      data={data}
      numColumns={1}
      maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={{ itemVisiblePercentThreshold: 100 }}
      initialNumToRender={1}
      onScroll={handleScroll}
      renderItem={renderItem}
      horizontal={horizontal}
      getItemLayout={(_data, index) => ({
        length: itemSize,
        offset: itemSize * index,
        index,
      })}
      initialScrollIndex={scrollToIndexFromStart}
      {...showsScrollIndicator}
    />
  );
};

export const FlatListLoop = React.memo(
  FlatListLoopComponent,
) as typeof FlatListLoopComponent;
