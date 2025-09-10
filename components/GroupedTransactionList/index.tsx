import { View, StyleSheet } from 'react-native';
import { useMemo, useCallback } from 'react';
import { FlashList } from '@shopify/flash-list';

// Components
import TextCustom from '../Text';
import TransactionItem, { TransactionItemProps } from '../TransactionItem';

// Utils
import { GroupedTransaction } from '@/utils/dateHelpers';

// Themes
import { colors } from '@/themes';

interface GroupedTransactionListProps {
  groupedData: GroupedTransaction[];
}

const GroupedTransactionList = ({
  groupedData,
}: GroupedTransactionListProps) => {
  const renderItem = useCallback(
    ({ item }: { item: { type: 'header' | 'transaction'; data: any } }) => {
      if (item.type === 'header') {
        return (
          <View style={styles.headerContainer}>
            <TextCustom
              size="sm"
              fontFamily="semiBold"
              style={styles.dateHeader}
              color={colors.text.label}>
              {item.data.label}
            </TextCustom>
          </View>
        );
      } else {
        return (
          <View>
            <TransactionItem {...item.data} />
            <View style={styles.separator} />
          </View>
        );
      }
    },
    [],
  );

  const flattenedData = useMemo(() => {
    return groupedData.reduce(
      (acc, group) => {
        acc.push({ type: 'header' as const, data: group });

        group.transactions.forEach(transaction => {
          const transformedTransaction: TransactionItemProps = {
            id: transaction.id.toString(),
            type: transaction.type,
            status: transaction.status,
            amount: transaction.amount,
            note: transaction.note,
            date: transaction.date,
          };
          acc.push({
            type: 'transaction' as const,
            data: transformedTransaction,
          });
        });

        return acc;
      },
      [] as Array<{ type: 'header' | 'transaction'; data: any }>,
    );
  }, [groupedData]);

  return (
    <View style={styles.container}>
      <FlashList
        data={flattenedData}
        keyExtractor={(item, index) =>
          item.type === 'header'
            ? `header-${item.data.date}`
            : `transaction-${item.data.id}`
        }
        renderItem={renderItem}
        getItemType={item => item.type}
        estimatedItemSize={80}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 20,
  },
  headerContainer: {
    paddingVertical: 12,
    paddingHorizontal: 4,
    backgroundColor: 'transparent',
  },
  dateHeader: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  separator: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 8,
    marginHorizontal: 4,
  },
});

export default GroupedTransactionList;
