import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';

// Hooks
import { useGetCardsByUserId, useGetTransactionsByCardId } from '@/hooks';

// Stores
import { useAuthStore } from '@/stores';

// Utils
import { groupTransactionsByDate } from '@/utils';

// Themes
import { colors } from '@/themes';

// Constants
import { ROUTES } from '@/constants';

// Components
import TextCustom from '@/components/Text';
import {
  SubHeader,
  GroupedTransactionList,
  LayoutScreen,
  VirtualCard,
  Skeleton,
} from '@/components';

const TransactionReportScreen: React.FC = () => {
  const { userId } = useAuthStore();
  const { data: cards = [] } = useGetCardsByUserId(userId);

  // Get the first card for display
  const card = cards?.[0];
  const { id: cardId } = card || {};

  // Only fetch transactions for the specific card
  const { data: transactions = [], isLoading } =
    useGetTransactionsByCardId(cardId);

  const handleBack = () => {
    router.push(ROUTES.HOME);
  };

  // Group transactions by date for better organization
  const groupedTransactions = groupTransactionsByDate(transactions);

  return (
    <LayoutScreen
      accessibilityLabel="Transaction Report screen"
      scrollable={false}>
      <View style={styles.wrapperSubHeader}>
        <SubHeader
          title="Transaction Report"
          onBackPress={handleBack}
          style={styles.subHeader}
          titleColor={colors.light}
        />
      </View>
      <View style={styles.profileCard}>
        {card && (
          <View style={styles.cardStack}>
            <VirtualCard data={card} />
          </View>
        )}
      </View>

      <View style={styles.panel}>
        {isLoading ? (
          <View style={styles.skeletonWrapper}>
            {[...Array(4)].map((_, index) => (
              <View key={index} style={styles.rowSkeleton}>
                <Skeleton style={styles.largeSkeleton} />
                <Skeleton style={styles.smallSkeleton} />
              </View>
            ))}
          </View>
        ) : (
          <>
            {groupedTransactions.length > 0 ? (
              <GroupedTransactionList groupedData={groupedTransactions} />
            ) : (
              <View style={styles.noDataContainer}>
                <TextCustom color={colors.text.label} fontFamily="medium">
                  No transactions found
                </TextCustom>
              </View>
            )}
          </>
        )}
      </View>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  wrapperSubHeader: {
    backgroundColor: colors.primary,
    paddingBottom: 60,
  },
  subHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 80,
  },

  profileCard: {
    backgroundColor: colors.light,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: -30,
  },

  cardStack: {
    alignItems: 'center',
    marginTop: -120,
  },

  panel: {
    flex: 1,
    backgroundColor: colors.light,
    marginHorizontal: 12,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },

  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },

  skeletonWrapper: {
    gap: 20,
  },

  rowSkeleton: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },

  largeSkeleton: {
    width: 170,
    height: 40,
  },

  smallSkeleton: {
    width: 40,
    height: 40,
  },
});

export default TransactionReportScreen;
