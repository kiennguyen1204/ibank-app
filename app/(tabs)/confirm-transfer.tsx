import { StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

// Themes
import { colors } from '@/themes';

// Constants
import {
  NOTIFICATION_ACTION_KEYS,
  OTP_NUMBER,
  ROUTES,
  TRANSACTION_FEE,
} from '@/constants';

// Hooks
import {
  useCreateTransaction,
  useFirebasePhoneAuth,
  useGetCardByCardNumber,
  useGetCardsByUserId,
} from '@/hooks';

// Stores
import { useAuthStore } from '@/stores';

// Utils
import {
  checkAndRequestNotificationPermission,
  scheduleNotification,
} from '@/utils';

// Components
import { LayoutScreen, SubHeader, ScreenCaptureHandler } from '@/components';
import ConfirmForm from '@/components/ConfirmForm';

type CardInfo = {
  cardNumber: string;
  amount: string;
  content: string;
  from: string;
  name: string;
  fromUserId: string;
};

const ConfirmScreen = () => {
  const router = useRouter();

  const {
    from = '',
    cardNumber = '',
    amount = 0,
    content = '',
    name = '',
    fromUserId,
  } = useLocalSearchParams<CardInfo>();

  const { confirmOtp, sendOtp, isLoading, error = '' } = useFirebasePhoneAuth();
  const { data: fromCard } = useGetCardsByUserId(fromUserId);

  const { mutateAsync: getCardByCardNumber, isPending: isPendingCard } =
    useGetCardByCardNumber();
  const {
    mutateAsync: createTransaction,
    isPending: isPendingCreateTransaction,
  } = useCreateTransaction();

  const { user } = useAuthStore();

  const { phone = '' } = user;

  const handleSentOTP = () => {
    phone && sendOtp(phone);
  };

  // handle confirm transfer
  const handleConfirm = async (code: string) => {
    if (!code || code.length < OTP_NUMBER) return;
    const ok = await confirmOtp(code);

    if (ok) {
      const toCard = await getCardByCardNumber(cardNumber);

      if (fromCard && toCard) {
        createTransaction({
          fromCard: fromCard[0],
          toCard,
          amount: Number(amount),
          note: content,
          transactionFee: TRANSACTION_FEE,
        });

        await checkAndRequestNotificationPermission();

        scheduleNotification(
          'Transfer transaction successfully',
          `Click to see transaction report for ${name}`,
          NOTIFICATION_ACTION_KEYS.HANDLE_DEEPLINKING,
          { url: 'transaction-report' },
        );

        router.push({
          pathname: ROUTES.TRANSFER_SUCCESSFUL,
          params: { amount, name },
        });
      }
    }
  };

  const handleBack = () => router.back();

  return (
    <LayoutScreen accessibilityLabel="Confirm Screen" scrollable={false}>
      <SubHeader
        title="Transfer"
        onBackPress={handleBack}
        style={styles.subHeader}
      />
      <ScreenCaptureHandler style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <ConfirmForm
            onConfirm={handleConfirm}
            onSentOTP={handleSentOTP}
            from={from}
            isLoading={isLoading || isPendingCard || isPendingCreateTransaction}
            error={error}
            cardNumber={cardNumber}
            amount={amount.toString()}
            content={content}
            name={name}
            transactionFee={TRANSACTION_FEE}
          />
        </ScrollView>
      </ScreenCaptureHandler>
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

  subHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
  },
});

export default ConfirmScreen;
