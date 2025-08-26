import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import TransactionItem, { TransactionItemProps } from '../TransactionItem';

import { styles } from './styles';

interface TransactionListProps {
  data: TransactionItemProps[];
}

const TransactionList: React.FC<TransactionListProps> = ({ data }) => {
  const Separator = () => (
    <View testID="transaction-separator" style={styles.separator} />
  );

  const renderItem = ({ item }: { item: TransactionItemProps }) => (
    <TransactionItem {...item} />
  );

  return (
    <View style={styles.listContainer}>
      <FlashList
        data={data}
        keyExtractor={(item, index) => (item.id ? item.id : index.toString())}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        estimatedItemSize={200}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TransactionList;
