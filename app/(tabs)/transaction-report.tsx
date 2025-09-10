import {
  View,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

// Components
import VirtualCard from '@/components/VirtualCard';
import TextCustom from '@/components/Text';
import { SubHeader, GroupedTransactionList, LayoutScreen } from '@/components';

// Hooks
import { useGetTransactions, useGetCardsByUserId } from '@/hooks';
import { useAuthStore } from '@/stores';

// Utils
import { groupTransactionsByDate } from '@/utils';

// Themes
import { colors } from '@/themes';
import { ROUTES } from '@/constants';

const TransactionReportScreen: React.FC = () => {
  const { userId } = useAuthStore();
  const { data: userCards } = useGetCardsByUserId(userId);
  const { data: transactions = [], isLoading } = useGetTransactions();

  // Get the first card for display
  const cardData = userCards?.[0];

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
        {cardData && (
          <View style={styles.cardStack}>
            <VirtualCard data={cardData} />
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
    paddingTop: 28,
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
