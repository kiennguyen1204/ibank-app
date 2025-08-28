import { View, StyleSheet, Image } from 'react-native';

// Components
import { Button } from '@/components';
import TextCustom from '@/components/Text';

// Themes
import { colors } from '@/themes';
import { router } from 'expo-router';
import { ROUTES } from '@/constants/routes';

const GetStartedScreen = () => {
  const handleGetStarted = () => {
    router.replace(ROUTES.LOGIN);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Image
            source={{ uri: 'logo' }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <TextCustom style={styles.title} size="xl" color={colors.secondary}>
          Welcome to iBank
        </TextCustom>
        <TextCustom
          style={styles.subtitle}
          size="sm"
          color={colors.secondary}
          allowFontScaling>
          Your Money, Your Way.
        </TextCustom>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          textStyle={styles.buttonText}
          title="Get Started"
          variant="secondary"
          onPress={handleGetStarted}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },

  logo: {
    width: 130,
    height: 130,
  },

  title: {
    fontWeight: 'bold',
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'Poppins-Bold',
  },
  subtitle: {
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: 48,
    fontFamily: 'Poppins-Regular',
    paddingHorizontal: 24,
    maxWidth: 350,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    position: 'absolute',
    bottom: 60,
    zIndex: 2,
    paddingHorizontal: 20,
  },

  buttonText: {
    fontWeight: 'bold',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default GetStartedScreen;
