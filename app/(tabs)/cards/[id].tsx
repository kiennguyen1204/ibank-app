import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

// Hooks
import { useGetCardById } from '@/hooks';

// Themes
import { colors } from '@/themes';

// Utils
import { formatCardNumber, isIOS } from '@/utils';

//  Constants
import { ERROR_MESSAGES } from '@/constants';

// Components
import {
  SubHeader,
  TextCustom,
  ScreenCaptureHandler,
  Skeleton,
} from '@/components';

const CardDetail = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const { data: card, isLoading } = useGetCardById(String(id));

  const { name = '-', balance = 0, cardNumber = '-' } = card || {};

  const handleBack = () => {
    router.back();
  };

  const formattedCardNumber = formatCardNumber(cardNumber);

  return (
    <View style={styles.container}>
      <SubHeader
        title="Card"
        onBackPress={handleBack}
        style={styles.subHeader}
        titleColor={colors.dark}
      />

      {isLoading ? (
        <View style={styles.skeletonWrapper}>
          <Skeleton style={styles.skeleton} lines={5} />
        </View>
      ) : (
        <>
          {card ? (
            <ScreenCaptureHandler style={styles.content}>
              <View style={styles.infoRow}>
                <TextCustom
                  size="base"
                  fontFamily="medium"
                  color={colors.text.label}>
                  Name
                </TextCustom>
                <TextCustom
                  size="base"
                  fontFamily="semiBold"
                  color={colors.primary}>
                  {name}
                </TextCustom>
              </View>

              <View style={styles.infoRow}>
                <TextCustom
                  size="base"
                  fontFamily="medium"
                  color={colors.text.label}>
                  Card number
                </TextCustom>
                <TextCustom
                  size="base"
                  fontFamily="semiBold"
                  color={colors.primary}>
                  {formattedCardNumber}
                </TextCustom>
              </View>

              <View style={styles.infoRow}>
                <TextCustom
                  size="base"
                  fontFamily="medium"
                  color={colors.text.label}>
                  Valid from
                </TextCustom>
                <TextCustom
                  size="base"
                  fontFamily="semiBold"
                  color={colors.primary}>
                  10/15
                </TextCustom>
              </View>

              <View style={styles.infoRow}>
                <TextCustom
                  size="base"
                  fontFamily="medium"
                  color={colors.text.label}>
                  Good thru
                </TextCustom>
                <TextCustom
                  size="base"
                  fontFamily="semiBold"
                  color={colors.primary}>
                  10/20
                </TextCustom>
              </View>

              <View style={styles.infoRow}>
                <TextCustom
                  size="base"
                  fontFamily="medium"
                  color={colors.text.label}>
                  Available balance
                </TextCustom>
                <TextCustom
                  size="base"
                  fontFamily="semiBold"
                  color={colors.primary}>
                  ${balance}
                </TextCustom>
              </View>
            </ScreenCaptureHandler>
          ) : (
            <TextCustom style={styles.errorTextCustom}>
              {ERROR_MESSAGES.NO_CARD_FOUND}
            </TextCustom>
          )}
        </>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: 'white',
  },

  subHeader: {
    paddingTop: !isIOS() ? 60 : 10,
  },

  content: {
    flex: 1,
    paddingTop: 20,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  errorTextCustom: {
    marginTop: 40,
    fontSize: 16,
    textAlign: 'center',
    color: colors.text.description,
  },

  skeletonWrapper: {
    gap: 15,
    marginTop: 24,
  },

  skeleton: {
    height: 36,
  },
});

export default CardDetail;
