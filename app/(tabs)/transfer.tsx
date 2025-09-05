import { useMemo } from 'react';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

// Themes
import { colors, fontFamilies } from '@/themes';

// Stores
import { useAuthStore } from '@/stores';

// Utils
import { formatCardNumber } from '@/utils';

// Hooks
import { useGetCardsByUserId } from '@/hooks';

// Mocks
import { CARD_TYPES } from '@/mocks';

// Components
import {
  CreditCardIcon,
  Input,
  LayoutScreen,
  SubHeader,
  TransferForm,
  TextCustom,
} from '@/components';

// Constants
import { ROUTES } from '@/constants';

const TransferScreen = () => {
  const { user, userId } = useAuthStore();
  const { data: userCards } = useGetCardsByUserId(userId);

  const userCardData = useMemo(() => {
    const cardData = userCards?.[0];
    if (cardData) {
      return {
        id: cardData.id,
        name: cardData.name,
        cardType: cardData.cardType,
        cardNumber: cardData.cardNumber,
        balance: cardData.balance,
      };
    }

    return {
      id: user?.id ? parseInt(user.id) : 1,
      name: user?.name || 'User',
      cardType: CARD_TYPES.PREMIUM,
      cardNumber: '0000000000000000',
      balance: 0,
    };
  }, [userCards, user?.id, user?.name]);

  const formattedCardNumber = formatCardNumber(userCardData.cardNumber);
  const handleSubmit = () => {
    router.push(ROUTES.CONFIRM_TRANSFER);
  };

  const handleBack = () => router.back();

  return (
    <LayoutScreen
      accessibilityLabel="Transfer Screen"
      safeAreaStyle={styles.container}>
      <View style={styles.headerSection}>
        <SubHeader title="Transfer" onBackPress={handleBack} />
      </View>
      <View style={styles.accountSection}>
        <Input
          value={formattedCardNumber}
          editable={false}
          label="Account"
          inputStyle={styles.input}
          labelStyle={styles.labelStyle}
        />
        <TextCustom
          color={colors.primary}
          size="sm"
          fontFamily="semiBold"
          style={styles.balance}>
          Available balance: {userCardData.balance}$
        </TextCustom>
      </View>
      <View style={styles.transactionTypeSection}>
        <TextCustom
          color={colors.text.label}
          size="sm"
          fontFamily="semiBold"
          style={styles.sectionTitle}>
          Type transaction
        </TextCustom>
        <View style={styles.transferTypeCard}>
          <CreditCardIcon width={28} height={28} />
          <TextCustom
            color={colors.light}
            fontFamily="semiBold"
            size="sm"
            style={styles.cardText}>
            Transfer via{'\n'}card number
          </TextCustom>
        </View>
      </View>
      <TransferForm onSubmit={handleSubmit} />
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fdfdfe',
    padding: 16,
  },
  accountSection: {
    marginBottom: 24,
  },
  headerSection: {
    paddingTop: 50,
    paddingBottom: 20,
  },
  input: {
    fontFamily: fontFamilies.medium,
    color: colors.text.label,
  },
  labelStyle: {
    fontSize: 16,
  },
  balance: {
    paddingTop: 8,
    marginLeft: 4,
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

export default TransferScreen;
