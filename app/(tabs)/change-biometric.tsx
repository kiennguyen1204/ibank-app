import { View, StyleSheet, Switch, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';

// Components
import { TextCustom, LayoutScreen, Biometric, SubHeader } from '@/components';

// Hooks
import { useBiometric } from '@/hooks';

// Services
import { biometricAuthService } from '@/services';

// Stores
import { useAuthStore } from '@/stores';

// Themes
import { colors } from '@/themes';

// Constants
import { BIOMETRIC_MESSAGES, ROUTES } from '@/constants';

const ChangeBiometric = () => {
  const { capabilities, loading, getBiometricTypeLabel } = useBiometric();
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const { accessToken, userId, user } = useAuthStore(state => ({
    accessToken: state.accessToken,
    userId: state.userId,
    user: state.user,
  }));

  useEffect(() => {
    const checkBiometricStatus = async () => {
      if (capabilities.isAvailable) {
        const isEnabled = await biometricAuthService.isBiometricEnabled();
        setIsBiometricEnabled(isEnabled);
      } else {
        setIsBiometricEnabled(false);
      }
    };

    checkBiometricStatus();
  }, [capabilities.isAvailable]);

  const handleEnableBiometric = async () => {
    if (!capabilities.isAvailable) {
      Alert.alert(
        BIOMETRIC_MESSAGES.NOT_AVAILABLE_TITLE,
        BIOMETRIC_MESSAGES.NOT_AVAILABLE_MESSAGE,
      );
      return;
    }

    try {
      const success = await biometricAuthService.enableBiometric(
        accessToken,
        userId,
        user,
      );

      if (success) {
        setIsBiometricEnabled(true);
        Alert.alert(
          BIOMETRIC_MESSAGES.SUCCESS_TITLE,
          BIOMETRIC_MESSAGES.AUTH_ENABLED_SUCCESS(
            getBiometricTypeLabel(capabilities.preferredType),
          ),
        );
      } else {
        Alert.alert(
          BIOMETRIC_MESSAGES.AUTH_FAILED_TITLE,
          BIOMETRIC_MESSAGES.AUTH_FAILED_MESSAGE,
        );
      }
    } catch (error) {
      console.error('Error enabling biometric:', error);
      Alert.alert(
        'Error',
        'Failed to enable biometric authentication. Please try again.',
      );
    }
  };

  const handleDisableBiometric = async () => {
    try {
      await biometricAuthService.disableBiometric();
      setIsBiometricEnabled(false);
      Alert.alert(
        BIOMETRIC_MESSAGES.DISABLED_TITLE,
        BIOMETRIC_MESSAGES.AUTH_DISABLED_MESSAGE(
          getBiometricTypeLabel(capabilities.preferredType),
        ),
      );
    } catch (error) {
      console.error('Error disabling biometric:', error);
      Alert.alert(
        'Error',
        'Failed to disable biometric authentication. Please try again.',
      );
    }
  };

  const handleBiometricToggle = (enabled: boolean) => {
    const action = enabled ? handleEnableBiometric : handleDisableBiometric;
    action();
  };

  const renderBiometricInfo = () => {
    if (loading) {
      return (
        <TextCustom>{BIOMETRIC_MESSAGES.CHECKING_CAPABILITIES}</TextCustom>
      );
    }

    if (!capabilities.hasHardware) {
      return (
        <TextCustom style={styles.warningText}>
          {BIOMETRIC_MESSAGES.NO_HARDWARE_TEXT}
        </TextCustom>
      );
    }

    if (!capabilities.isEnrolled) {
      return (
        <TextCustom style={styles.warningText}>
          {BIOMETRIC_MESSAGES.NO_ENROLLED_TEXT(
            getBiometricTypeLabel(capabilities.preferredType),
          )}
        </TextCustom>
      );
    }

    return (
      <TextCustom style={styles.infoText}>
        {BIOMETRIC_MESSAGES.AVAILABLE_TEXT(
          getBiometricTypeLabel(capabilities.preferredType),
        )}
      </TextCustom>
    );
  };

  const handleBack = () => router.push(ROUTES.SETTING);

  return (
    <LayoutScreen accessibilityLabel="Change Biometric Screen">
      <View style={styles.header}>
        <SubHeader
          title={BIOMETRIC_MESSAGES.SETTING_TITLE}
          onBackPress={handleBack}
          style={styles.subHeader}
          titleColor={colors.light}
        />
      </View>
      <View style={styles.container}>
        <View style={styles.biometricPreview}>
          <Biometric
            autoDetectMode={true}
            size={80}
            disabled={!capabilities.isAvailable}
          />
          <TextCustom style={styles.biometricLabel}>
            {capabilities.preferredType
              ? getBiometricTypeLabel(capabilities.preferredType)
              : BIOMETRIC_MESSAGES.BIOMETRIC_LABEL}
          </TextCustom>
        </View>

        {renderBiometricInfo()}

        <View style={styles.switchContainer}>
          <TextCustom style={styles.switchLabel}>
            {BIOMETRIC_MESSAGES.ENABLE_SWITCH_LABEL(
              getBiometricTypeLabel(capabilities.preferredType),
            )}
          </TextCustom>
          <Switch
            value={isBiometricEnabled}
            onValueChange={handleBiometricToggle}
            disabled={!capabilities.isAvailable}
            trackColor={{ false: colors.icon, true: colors.primary }}
            thumbColor={colors.light}
          />
        </View>

        <View style={styles.infoContainer}>
          <TextCustom style={styles.infoTitle}>
            {BIOMETRIC_MESSAGES.HOW_IT_WORKS_TITLE}
          </TextCustom>
          <TextCustom style={styles.infoText}>
            {BIOMETRIC_MESSAGES.HOW_IT_WORKS_1(
              getBiometricTypeLabel(capabilities.preferredType),
            )}
          </TextCustom>
          <TextCustom style={styles.infoText}>
            {BIOMETRIC_MESSAGES.HOW_IT_WORKS_2}
          </TextCustom>
          <TextCustom style={styles.infoText}>
            {BIOMETRIC_MESSAGES.HOW_IT_WORKS_3}
          </TextCustom>
        </View>
      </View>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingBottom: 40,
    paddingTop: 28,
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
    color: colors.text.primary,
  },
  biometricPreview: {
    alignItems: 'center',
    marginBottom: 32,
  },
  biometricLabel: {
    marginTop: 12,
    fontSize: 16,
    color: colors.text.primary,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.light,
    borderRadius: 12,
    marginBottom: 24,
  },
  switchLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.text.primary,
  },
  infoContainer: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.text.primary,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 8,
    color: colors.text.description,
    lineHeight: 20,
  },
  warningText: {
    fontSize: 14,
    color: colors.error,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
});

export default ChangeBiometric;
