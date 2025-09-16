import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  SafeAreaView,
  StyleProp,
  ViewStyle,
} from 'react-native';

// Constants
import { KEYBOARD_BEHAVIOR } from '@/constants';

// Utils
import { getKeyboardVerticalOffset, isIOS } from '@/utils';

// Styles
import { styles } from './style';

type LayoutScreenProps = {
  children: React.ReactNode;
  safeAreaStyle?: StyleProp<ViewStyle>;
  keyboardAvoidingStyle?: StyleProp<ViewStyle>;
  scrollViewStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
  behavior?: 'height' | 'position' | 'padding' | undefined;
  accessibilityLabel?: string;
  scrollable?: boolean;
  onDismiss?: () => void;
};

const LayoutScreen = ({
  children,
  safeAreaStyle,
  keyboardAvoidingStyle,
  scrollViewStyle,
  contentContainerStyle,
  keyboardVerticalOffset,
  behavior = isIOS() ? 'padding' : KEYBOARD_BEHAVIOR,
  accessibilityLabel,
  scrollable = true,
  onDismiss,
}: LayoutScreenProps) => {
  const kvOffset = getKeyboardVerticalOffset(0, keyboardVerticalOffset ?? 20);

  return isIOS() ? (
    <SafeAreaView style={[styles.safeArea, safeAreaStyle]}>
      <KeyboardAvoidingView
        style={[styles.container, keyboardAvoidingStyle]}
        behavior={behavior}
        keyboardVerticalOffset={kvOffset}
        accessible
        accessibilityLabel={accessibilityLabel}>
        {scrollable ? (
          <ScrollView
            contentContainerStyle={[styles.flexGrow, contentContainerStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={[styles.scroll, scrollViewStyle]}
            accessible
            accessibilityLabel={
              accessibilityLabel
                ? `${accessibilityLabel} container`
                : 'content container'
            }>
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  ) : (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss();
        onDismiss?.();
      }}
      accessible={false}
      accessibilityLabel="Dismiss keyboard">
      <SafeAreaView style={[styles.safeArea, safeAreaStyle]}>
        <KeyboardAvoidingView
          style={[styles.container, keyboardAvoidingStyle]}
          behavior={behavior}
          keyboardVerticalOffset={kvOffset}
          accessible
          accessibilityLabel={accessibilityLabel}>
          {scrollable ? (
            <ScrollView
              contentContainerStyle={[styles.flexGrow, contentContainerStyle]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              style={[styles.scroll, scrollViewStyle]}
              accessible
              accessibilityLabel={
                accessibilityLabel
                  ? `${accessibilityLabel} container`
                  : 'content container'
              }>
              {children}
            </ScrollView>
          ) : (
            children
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default LayoutScreen;
