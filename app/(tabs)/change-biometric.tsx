import { View, StyleSheet, Switch, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';

// Components
import { TextCustom, LayoutScreen, Biometric, SubHeader } from '@/components';

// Hooks
import { useBiometric } from '@/hooks';

// Themes
import { colors } from '@/themes';

// Constants
import { BIOMETRIC_MESSAGES } from '@/constants';

const ChangeBiometric = () => {
  const { capabilities, loading, authenticate, getBiometricTypeLabel } =
    useBiometric();
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);

  useEffect(() => {
    setIsBiometricEnabled(capabilities.isAvailable);
  }, [capabilities.isAvailable]);

  const handleBiometricToggle = async (enabled: boolean) => {
    if (enabled) {
      if (capabilities.isAvailable) {
        const result = await authenticate({
          promptMessage: `Test ${getBiometricTypeLabel(capabilities.preferredType)} authentication`,
        });

        if (result.success) {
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
            result.error || BIOMETRIC_MESSAGES.AUTH_FAILED_MESSAGE,
          );
        }
      } else {
        Alert.alert(
          BIOMETRIC_MESSAGES.NOT_AVAILABLE_TITLE,
          BIOMETRIC_MESSAGES.NOT_AVAILABLE_MESSAGE,
        );
      }
    } else {
      setIsBiometricEnabled(false);
      Alert.alert(
        BIOMETRIC_MESSAGES.DISABLED_TITLE,
        BIOMETRIC_MESSAGES.AUTH_DISABLED_MESSAGE(
          getBiometricTypeLabel(capabilities.preferredType),
        ),
      );
    }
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

  const handleBack = () => router.back();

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
