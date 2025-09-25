import { View } from 'react-native';
import { useCallback } from 'react';
import { FlashList } from '@shopify/flash-list';
import TransactionItem, { TransactionItemProps } from '../TransactionItem';

import { styles } from './styles';

interface TransactionListProps {
  data: TransactionItemProps[];
}

const TransactionList: React.FC<TransactionListProps> = ({ data }) => {
  const renderItem = useCallback(
    ({ item }: { item: TransactionItemProps }) => <TransactionItem {...item} />,
    [],
  );

  const keyExtractor = useCallback(
    (item: TransactionItemProps, index: number) =>
      item.id ? item.id : index.toString(),
    [],
  );

  return (
    <View style={styles.listContainer}>
      <FlashList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        estimatedItemSize={200}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      />
    </View>
  );
};

export default TransactionList;
