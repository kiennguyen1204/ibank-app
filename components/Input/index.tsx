import { forwardRef, memo } from 'react';
import {
  StyleProp,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

// Styles
import { styles } from './styles';

// Themes
import { colors } from '@/themes/colors';
import TextCustom from '../Text';

type InputProps = Omit<TextInputProps, 'style'> & {
  label?: string;
  error?: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  isDisable?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  leftIconAccessibilityLabel?: string;
  rightIconAccessibilityLabel?: string;
  labelStyle?: StyleProp<TextStyle>;
  onPressIcon?: () => void;
};

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label = '',
      error = '',
      isDisable = false,
      containerStyle,
      leftIconAccessibilityLabel = '',
      rightIconAccessibilityLabel = '',
      inputStyle,
      rightIcon,
      leftIcon,
      labelStyle,
      onPressIcon,
      ...rest
    },
    ref,
  ) => (
    <>
      {label ? (
        <TextCustom testID="input-label" style={[styles.label, labelStyle]}>
          {label}
        </TextCustom>
      ) : null}
      <View
        style={[styles.container, error && styles.inputError, containerStyle]}>
        <View style={styles.inputContainer}>
          {leftIcon && (
            <TouchableOpacity
              accessible
              accessibilityRole="button"
              accessibilityLabel={leftIconAccessibilityLabel}
              accessibilityHint={`Tab to ${leftIconAccessibilityLabel}`}
              style={styles.iconContainer}
              onPress={onPressIcon}>
              {leftIcon}
            </TouchableOpacity>
          )}
          <TextInput
            testID="text-input"
            style={[
              styles.input,
              { color: isDisable ? colors.text.primary : colors.dark },
            ]}
            editable={!isDisable}
            ref={ref}
            placeholderTextColor={colors.text.primary}
            {...rest}
          />

          {rightIcon && (
            <TouchableOpacity
              accessible
              accessibilityRole="button"
              accessibilityLabel={rightIconAccessibilityLabel}
              accessibilityHint={`Tab to ${rightIconAccessibilityLabel}`}
              style={styles.iconContainer}
              testID="right-icon"
              onPress={onPressIcon}>
              {rightIcon}
            </TouchableOpacity>
          )}
        </View>
      </View>
      {error ? (
        <Text testID="input-error" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </>
  ),
);

Input.displayName = 'Input';

export default memo(Input);
