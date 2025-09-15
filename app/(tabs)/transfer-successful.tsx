import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

// Themes
import { colors } from '@/themes';

// Constants
import { IMAGES, ROUTES } from '@/constants';

// Components
import LayoutScreen from '@/components/LayoutScreen';
import Image from '@/components/Image';
import Button from '@/components/Button';
import TextCustom from '@/components/Text';

const TransferSuccessful = () => {
  const router = useRouter();

  const { amount = 0, name = '' } = useLocalSearchParams();

  const handleConfirm = () => {
    router.replace(ROUTES.HOME);
  };

  return (
    <LayoutScreen
      accessibilityLabel="Transfer successful screen"
      scrollable={false}>
      <View style={styles.container}>
        <View style={styles.midWrap}>
          <View style={styles.imageWrap}>
            <Image
              source={IMAGES.ILLUSTRATION_SUCCESSFUL}
              style={styles.image}
              contentFit="contain"
            />
          </View>

          <View style={styles.content}>
            <TextCustom
              fontFamily="semiBold"
              color={colors.primary}
              style={styles.title}>
              Transfer successful!
            </TextCustom>

            <TextCustom
              size="sm"
              fontFamily="semiBold"
              color={colors.dark}
              style={styles.subtitle}>
              You have successfully transferred
            </TextCustom>

            <TextCustom style={styles.highlight}>
              <TextCustom size="sm" fontFamily="semiBold" color={colors.error}>
                ${amount}
              </TextCustom>
              <TextCustom fontFamily="semiBold" size="sm" color={colors.dark}>
                {' to '}
              </TextCustom>
              <TextCustom
                size="sm"
                fontFamily="semiBold"
                color={colors.primary}>
                {name!}
              </TextCustom>
            </TextCustom>
          </View>
        </View>

        <View style={styles.footer}>
          <Button title="Confirm" onPress={handleConfirm} />
        </View>
      </View>
    </LayoutScreen>
  );
};

export default TransferSuccessful;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  imageWrap: {
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 12,
  },
  midWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 342,
    height: 188,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  title: {
    marginTop: 8,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
  highlight: {
    marginTop: 8,
    textAlign: 'center',
  },

  footer: {
    marginTop: 16,
    paddingBottom: 24,
  },
});
