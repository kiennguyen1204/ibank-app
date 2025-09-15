import { View, FlatList, ListRenderItemInfo } from 'react-native';
import styles from './styles';
import CardItem from '../CardItem';
import { Href } from 'expo-router';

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
  style?: object;
}

const CardList = ({ data, numColumns = 3, style }: CardListProps) => {
  const renderItem = ({ item }: ListRenderItemInfo<CardListItem>) => (
    <View style={styles.itemWrapper}>
      <CardItem icon={item.icon} title={item.title} onPress={item.onPress} />
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.key}
      numColumns={numColumns}
      contentContainerStyle={[styles.container, style]}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default CardList;
