import { StyleProp, View, ViewStyle, TouchableOpacity } from 'react-native';

// Components
import FingerprintIcon from '../icons/FingerprintIcon';
import FaceIdIcon from '../icons/FaceIdIcon';

// Hooks
import { useBiometric } from '@/hooks';

export type Mode = 'fingerprint' | 'face';

type Props = {
  mode?: Mode;
  defaultMode?: Mode;
  disabled?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onAuthSuccess?: () => void;
  onAuthError?: (error: string) => void;
  autoDetectMode?: boolean;
};

const Biometric = ({
  mode,
  defaultMode = 'fingerprint',
  disabled = false,
  size = 64,
  style,
  onPress,
  onAuthSuccess,
  onAuthError,
  autoDetectMode = true,
}: Props) => {
  const { capabilities, authenticate } = useBiometric();

  const currentMode =
    autoDetectMode && capabilities.preferredType
      ? capabilities.preferredType
      : mode ?? defaultMode;

  const handlePress = async () => {
    try {
      if (onPress) {
        onPress();
        return;
      }

      if (onAuthSuccess || onAuthError) {
        const result = await authenticate({
          promptMessage: `Authenticate with ${capabilities.preferredType === 'face' ? 'Face ID' : 'Touch ID'}`,
        });

        if (result.success && onAuthSuccess) {
          onAuthSuccess();
        } else if (!result.success && onAuthError) {
          onAuthError(result.error || 'Authentication failed');
        }
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
    }
  };

  if (autoDetectMode && !capabilities.isAvailable) {
    return null;
  }

  const BiometricContent = (
    <View style={style} testID="biometric-view" pointerEvents="none">
      {currentMode === 'fingerprint' ? (
        <FingerprintIcon size={size} disabled={disabled} onPress={undefined} />
      ) : (
        <FaceIdIcon size={size} disabled={disabled} onPress={undefined} />
      )}
    </View>
  );

  if (onPress || onAuthSuccess || onAuthError) {
    const isDisabled = disabled || !capabilities.isAvailable;
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={isDisabled}
        activeOpacity={0.7}
        testID="biometric-touchable">
        {BiometricContent}
      </TouchableOpacity>
    );
  }

  return BiometricContent;
};

export default Biometric;
