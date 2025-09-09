import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

// Components
import { ConfirmForm, LayoutScreen, SubHeader } from '@/components';

// Themes
import { colors } from '@/themes';

type CardInfo = {
  cardNumber: string;
  amount: string;
  content: string;
  from: string;
  name: string;
};

const ConfirmScreen = () => {
  const router = useRouter();

  const {
    from = '',
    cardNumber = '',
    amount = 0,
    content = '',
    name = '',
  } = useLocalSearchParams<CardInfo>();

  // handle confirm transfer
  const handleConfirm = () => {};

  const handleBack = () => router.back();

  return (
    <LayoutScreen
      accessibilityLabel="Confirm Screen"
      safeAreaStyle={styles.container}>
      <View style={styles.headerSection}>
        <SubHeader title="Transfer" onBackPress={handleBack} />
      </View>

      <ConfirmForm
        onConfirm={handleConfirm}
        from={from}
        cardNumber={cardNumber}
        amount={amount.toString()}
        content={content}
        name={name}
      />
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  headerSection: {
    paddingTop: 50,
  },

  transactionTypeSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  transferTypeCard: {
    backgroundColor: colors.primary,
    borderRadius: 15,
    padding: 20,
    flexDirection: 'column',
    alignItems: 'flex-start',
    width: 150,
  },
  cardText: {
    marginTop: 10,
  },
});
export default ConfirmScreen;
