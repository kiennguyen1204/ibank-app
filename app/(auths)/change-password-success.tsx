import { useRouter } from 'expo-router';
import { View, StyleSheet, TouchableOpacity } from 'react-native';

// Constants
import { IMAGES, ROUTES } from '@/constants';

// Themes
import { colors, fontFamilies } from '@/themes';

// Components
import { Button, ChevronLeftIcon, Image, TextCustom } from '@/components';

const ChangePasswordSuccessScreen = () => {
  const router = useRouter();

  const goBack = () => {
    router.replace(ROUTES.LOGIN);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={goBack}
        activeOpacity={0.7}
        testID="subheader-back-button">
        <ChevronLeftIcon width={16} height={16} color={colors.dark} />
      </TouchableOpacity>
      <Image
        source={IMAGES.CHANGE_PASSWORD_SUCCESSFUL}
        style={styles.image}
        contentFit="contain"
      />

      <TextCustom style={styles.title}>
        Change password successfully!
      </TextCustom>
      <TextCustom style={styles.description}>
        You have successfully change password. Please use the new password when
        Sign in.
      </TextCustom>

      <Button title="Ok" style={styles.button} onPress={goBack} />
    </View>
  );
};

export default ChangePasswordSuccessScreen;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 80,
    backgroundColor: colors.background.changePassword,
    flex: 1,
  },

  image: {
    marginTop: 24,
    width: '100%',
    height: 188,
  },

  title: {
    color: colors.primary,
    fontFamily: fontFamilies.semiBold,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 32,
  },

  description: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 24,
    paddingHorizontal: 10,
  },

  button: {
    marginTop: 32,
  },
});
