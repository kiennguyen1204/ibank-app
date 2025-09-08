import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

// Stores
import { useAuthStore } from '@/stores';

// Hooks
import { useGetCardsByUserId } from '@/hooks';

// Themes
import { colors } from '@/themes';

// Interface
import { ICard } from '@/interfaces';

// Utils
import { formatCardNumber } from '@/utils';

//  Constants
import { ERROR_MESSAGES } from '@/constants';

// Components
import { SubHeader, TextCustom } from '@/components';

const CardDetail = () => {
  const { id } = useLocalSearchParams();
  const { userId } = useAuthStore();
  const { data: userCards } = useGetCardsByUserId(userId);
  const router = useRouter();

  const card = (userCards ?? []).find(
    (c: ICard) => String(c.id) === String(id),
  );

  const handleBack = () => {
    router.back();
  };

  const formattedCardNumber = formatCardNumber(
    card?.cardNumber || '0000000000000000',
  );

  return (
    <View style={styles.container}>
      <SubHeader
        title="Card"
        onBackPress={handleBack}
        style={styles.subHeader}
        titleColor={colors.dark}
      />

      {card ? (
        <View style={styles.content}>
          <View style={styles.infoRow}>
            <TextCustom fontFamily="medium" color={colors.text.label}>
              Name
            </TextCustom>
            <TextCustom fontFamily="semiBold" color={colors.primary}>
              {card.name}
            </TextCustom>
          </View>

          <View style={styles.infoRow}>
            <TextCustom fontFamily="medium" color={colors.text.label}>
              Card number
            </TextCustom>
            <TextCustom fontFamily="semiBold" color={colors.primary}>
              {formattedCardNumber}
            </TextCustom>
          </View>

          <View style={styles.infoRow}>
            <TextCustom fontFamily="medium" color={colors.text.label}>
              Valid from
            </TextCustom>
            <TextCustom fontFamily="semiBold" color={colors.primary}>
              10/15
            </TextCustom>
          </View>

          <View style={styles.infoRow}>
            <TextCustom fontFamily="medium" color={colors.text.label}>
              Good thru
            </TextCustom>
            <TextCustom fontFamily="semiBold" color={colors.primary}>
              10/20
            </TextCustom>
          </View>

          <View style={styles.infoRow}>
            <TextCustom fontFamily="medium" color={colors.text.label}>
              Available balance
            </TextCustom>
            <TextCustom fontFamily="semiBold" color={colors.primary}>
              ${card.balance}
            </TextCustom>
          </View>
        </View>
      ) : (
        <TextCustom style={styles.errorTextCustom}>
          {ERROR_MESSAGES.NO_CARD_FOUND}
        </TextCustom>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 36,
    paddingHorizontal: 16,
    backgroundColor: 'white',
  },

  subHeader: {
    paddingTop: 60,
  },

  content: {
    flex: 1,
    paddingTop: 20,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  label: {
    fontSize: 16,
    color: '#898989',
    fontWeight: '400',
  },

  value: {
    fontSize: 16,
    color: '#3629B7',
    fontWeight: '600',
  },

  balanceValue: {
    fontSize: 16,
    color: '#3629B7',
    fontWeight: '600',
  },

  errorTextCustom: {
    marginTop: 40,
    fontSize: 16,
    color: '#898989',
  },

  detailBox: {
    marginTop: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    elevation: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  separator: { height: 1, backgroundColor: '#F0F0F0' },
});

export default CardDetail;
