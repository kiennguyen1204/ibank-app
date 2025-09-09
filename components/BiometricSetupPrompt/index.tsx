import { View, TouchableOpacity, Linking, Alert } from 'react-native';

// Constants
import { BIOMETRIC_MESSAGES } from '@/constants';

// Components
import TextCustom from '../Text';

// Styles
import styles from './styles';

interface BiometricSetupPromptProps {
  hasHardware: boolean;
  isEnrolled: boolean;
}

const BiometricSetupPrompt = ({
  hasHardware,
  isEnrolled,
}: BiometricSetupPromptProps) => {
  const handleSetupPress = () => {
    if (!hasHardware) {
      Alert.alert(
        BIOMETRIC_MESSAGES.BIOMETRIC_NOT_SUPPORTED_TITLE,
        BIOMETRIC_MESSAGES.BIOMETRIC_NOT_SUPPORTED_MESSAGE,
        [{ text: BIOMETRIC_MESSAGES.OK }],
      );
      return;
    }

    Alert.alert(
      BIOMETRIC_MESSAGES.SETUP_BIOMETRIC_TITLE,
      BIOMETRIC_MESSAGES.SETUP_BIOMETRIC_MESSAGE,
      [
        { text: BIOMETRIC_MESSAGES.CANCEL, style: 'cancel' },
        {
          text: BIOMETRIC_MESSAGES.OPEN_SETTINGS,
          onPress: () => {
            // Try to open biometric settings
            Linking.openSettings().catch(() => {
              Alert.alert(
                BIOMETRIC_MESSAGES.ERROR_TITLE,
                BIOMETRIC_MESSAGES.ERROR_OPEN_SETTINGS,
              );
            });
          },
        },
      ],
    );
  };

  if (!hasHardware) {
    return (
      <View style={styles.container}>
        <TextCustom style={styles.textLabel}>
          {BIOMETRIC_MESSAGES.BIOMETRIC_NOT_SUPPORTED_TEXT}
        </TextCustom>
      </View>
    );
  }

  if (!isEnrolled) {
    return (
      <TouchableOpacity onPress={handleSetupPress} style={styles.touchable}>
        <TextCustom style={styles.textPrimary}>
          {BIOMETRIC_MESSAGES.SETUP_FINGERPRINT_TEXT}
        </TextCustom>
        <TextCustom style={styles.textSecondary}>
          {BIOMETRIC_MESSAGES.TAP_TO_CONFIGURE}
        </TextCustom>
      </TouchableOpacity>
    );
  }

  return null;
};

export default BiometricSetupPrompt;
