import { Platform } from 'react-native';

/**
 * Return keyboardVerticalOffset value for KeyboardAvoidingView depending on platform.
 * Keep this small and deterministic so different screens can reuse the logic.
 */
export function getKeyboardVerticalOffset(
  iosValue: number,
  androidValue: number,
) {
  return Platform.OS === 'ios' ? iosValue : androidValue;
}

export default getKeyboardVerticalOffset;
