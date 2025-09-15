import { router, useFocusEffect, useNavigation } from 'expo-router';
import { StyleSheet, View } from 'react-native';

// Themes
import { colors, fontFamilies } from '@/themes';

// Stores
import { useAuthStore } from '@/stores';

// Utils
import { formatCardNumber } from '@/utils';

// Hooks
import { useGetCardsByUserId, useScreenFocus } from '@/hooks';

// Components
import {
  CreditCardIcon,
  Input,
  LayoutScreen,
  SubHeader,
  TransferForm,
  TextCustom,
  ScreenCaptureHandler,
} from '@/components';
import { TransferPayload } from '@/components/TransferForm';

// Constants
import { ROUTES } from '@/constants';

const TransferScreen = () => {
  const { userId } = useAuthStore();
  const { data: card = [], isLoading } = useGetCardsByUserId(userId);

  const isFocused = useScreenFocus();

  const { cardNumber: account = '', balance = 0 } = card[0];

  const formattedCardNumber = formatCardNumber(account);

  const handleSubmit = (data: TransferPayload) => {
    const { cardNumber, amount, content, name } = data;

    router.push({
      pathname: ROUTES.CONFIRM_TRANSFER,
      params: {
        cardNumber,
        amount,
        content,
        name,
        from: formattedCardNumber,
        fromUserId: userId,
      },
    });
  };

  const handleBack = () => router.back();

  return (
    <LayoutScreen
      accessibilityLabel="Transfer Screen"
      safeAreaStyle={styles.container}>
      <ScreenCaptureHandler style={{ flex: 1 }}>
        <View style={styles.headerSection}>
          <SubHeader title="Transfer" onBackPress={handleBack} />
        </View>
        <View style={styles.accountSection}>
          <Input
            value={formattedCardNumber}
            editable={false}
            label="Account"
            isDisable
          />
          <TextCustom size="xs" style={styles.balance}>
            Available balance: {balance}$
          </TextCustom>
        </View>
        <View style={styles.transactionTypeSection}>
          <TextCustom
            color={colors.text.label}
            size="xs"
            fontFamily="semiBold"
            style={styles.sectionTitle}>
            Type transaction
          </TextCustom>
          <View style={styles.transferTypeCard}>
            <CreditCardIcon />
            <TextCustom
              color={colors.light}
              fontFamily="semiBold"
              size="xs"
              style={styles.cardText}
              numberOfLines={2}>
              Transfer via{'\n'}card number
            </TextCustom>
          </View>
        </View>
        <TransferForm
          onSubmit={handleSubmit}
          balance={balance}
          isLoading={isLoading}
          isResetOnMount={isFocused}
        />
      </ScreenCaptureHandler>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  container: {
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
    color: colors.primary,
    fontFamily: fontFamilies.semiBold,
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
    paddingLeft: 16,
    paddingVertical: 16,
    width: 120,
  },

  cardText: {
    marginTop: 10,
  },
});

export default TransferScreen;
