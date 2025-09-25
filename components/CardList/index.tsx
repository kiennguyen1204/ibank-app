import { useCallback } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import styles from './styles';
import CardItem from '../CardItem';
import { Href } from 'expo-router';
import {
  FlashList,
  ListRenderItemInfo,
  FlashListProps,
} from '@shopify/flash-list';

export interface CardListItem {
  key: string;
  icon: string;
  title: string;
  path?: Href;
  onPress?: () => void;
}

interface CardListProps {
  data: CardListItem[];
  numColumns?: number;
  style?: StyleProp<ViewStyle>;
}

const CardList = ({ data, numColumns = 3, style }: CardListProps) => {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<CardListItem>) => (
      <View style={styles.itemWrapper}>
        <CardItem icon={item.icon} title={item.title} onPress={item.onPress} />
      </View>
    ),
    [],
  );

  const keyExtractor = useCallback((item: CardListItem) => item.key, []);

  // FlashList's contentContainerStyle expects a single object, not an array
  const contentStyle = StyleSheet.flatten([
    styles.container,
    style,
  ]) as NonNullable<FlashListProps<CardListItem>['contentContainerStyle']>;

  return (
    <FlashList<CardListItem>
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      numColumns={numColumns}
      contentContainerStyle={contentStyle}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={100} // helps performance; tweak to your card height
    />
  );
};

export default CardList;
