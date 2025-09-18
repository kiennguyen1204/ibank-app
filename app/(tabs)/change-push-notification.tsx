import { View, StyleSheet, Switch, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';

// Services
import { biometricAuthService } from '@/services';

// Stores
import { useAuthStore } from '@/stores';

// Themes
import { colors } from '@/themes';

// Constants
import { BIOMETRIC_MESSAGES, ROUTES } from '@/constants';

// Hooks
import { useBiometric } from '@/hooks';

// Components
import { TextCustom, LayoutScreen, Biometric, SubHeader } from '@/components';

const PushNotification = () => {
  const handleBack = () => router.push(ROUTES.SETTING);

  return (
    <LayoutScreen accessibilityLabel="Change Biometric Screen">
      <View style={styles.header}>
        <SubHeader
          title={'Push Notification'}
          onBackPress={handleBack}
          style={styles.subHeader}
          titleColor={colors.light}
        />
      </View>
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          <TextCustom fontFamily="semiBold" style={styles.title}>
            Coming soon!
          </TextCustom>
          <TextCustom size="sm" style={styles.subtitle}>
            This feature is currently under development.
          </TextCustom>
        </View>
      </View>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
  },

  subHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },

  container: {
    flex: 1,
    backgroundColor: colors.light,
    padding: 24,
  },

  infoContainer: {
    padding: 16,
    borderRadius: 12,
  },

  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: colors.text.label,
  },
});

export default PushNotification;
