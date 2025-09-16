import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';

// Hooks
import { useGetCardsByUserId, useGetTransactionsByCardId } from '@/hooks';

// Stores
import { useAuthStore } from '@/stores';

// Utils
import { groupTransactionsByDate, isIOS } from '@/utils';

// Themes
import { colors } from '@/themes';

// Constants
import { ROUTES } from '@/constants';

// Components
import VirtualCard from '@/components/VirtualCard';
import TextCustom from '@/components/Text';
import { SubHeader, GroupedTransactionList, LayoutScreen } from '@/components';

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
          <View style={styles.loadingContainer}>
            <TextCustom color={colors.text.label} fontFamily="medium">
              <ActivityIndicator size="small" color={colors.primary} />
            </TextCustom>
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
    paddingTop: !isIOS() ? 60 : 10,
    paddingHorizontal: 24,
    paddingBottom: 80,
  },

  profileCard: {
    backgroundColor: colors.light,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: -30,
  },

  container: { flex: 1, backgroundColor: '#fdfdfe' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 18,
    backgroundColor: '#fff',
  },
  title: { flex: 1, textAlign: 'center', fontSize: 20 },
  cardStack: { alignItems: 'center', marginTop: -120 },

  panel: {
    flex: 1,
    backgroundColor: colors.light,
    marginHorizontal: 12,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },

  listHeader: { marginBottom: 8, marginLeft: 16 },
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
});

export default TransactionReportScreen;
