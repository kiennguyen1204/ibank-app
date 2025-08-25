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

type InputProps = Omit<TextInputProps, 'style'> & {
  label?: string;
  error?: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  isDisable?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  onPressIcon?: () => void;
};

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label = '',
      error = '',
      isDisable = false,
      containerStyle,
      inputStyle,
      rightIcon,
      leftIcon,
      onPressIcon,
      ...rest
    },
    ref,
  ) => (
    <View>
      {label && (
        <Text testID="input-label" style={styles.label}>
          {label}
        </Text>
      )}
      <View
        style={[styles.container, error && styles.inputError, containerStyle]}>
        <View style={styles.inputContainer}>
          {leftIcon && (
            <TouchableOpacity
              accessible
              accessibilityRole="button"
              accessibilityLabel="Icon"
              accessibilityHint="Tab to Icon"
              style={styles.iconContainer}
              onPress={onPressIcon}>
              {leftIcon}
            </TouchableOpacity>
          )}
          <TextInput
            testID="text-input"
            style={[styles.input, inputStyle]}
            editable={!isDisable}
            ref={ref}
            {...rest}
          />

          {rightIcon && (
            <TouchableOpacity
              accessible
              accessibilityRole="button"
              accessibilityLabel="Icon"
              accessibilityHint="Tab to Icon"
              style={styles.iconContainer}
              onPress={onPressIcon}>
              {rightIcon}
            </TouchableOpacity>
          )}
        </View>
      </View>
      {error && (
        <Text testID="input-error" style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  ),
);

Input.displayName = 'Input';

export default memo(Input);
