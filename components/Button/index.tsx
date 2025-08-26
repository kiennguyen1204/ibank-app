import { memo, PropsWithChildren, ReactNode } from 'react';
import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';

// Interfaces
import { ButtonSize, ButtonVariant } from '@/interfaces';

// Styles
import { buttonBaseStyles, buttonSizes, buttonStyles } from './styles';

// Components
import Spinner from '../Spinner';

type ButtonProps = PropsWithChildren<TouchableOpacityProps> & {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  textStyle?: StyleProp<TextStyle>;
  isLoading?: boolean;
  leftIcon?: ReactNode;
};

const Button = ({
  title,
  variant = 'primary',
  size = 'base',
  disabled,
  children,
  style,
  textStyle,
  isLoading,
  leftIcon,
  ...rest
}: ButtonProps) => {
  const isDisabled = isLoading || disabled;

  return (
    <TouchableOpacity
      accessible
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={title ? `Tap to ${title.toLowerCase()}` : undefined}
      accessibilityState={{
        disabled: disabled || isLoading,
        busy: isLoading,
      }}
      activeOpacity={0.8}
      disabled={isDisabled}
      style={[
        buttonBaseStyles,
        buttonStyles[variant].button,
        buttonSizes[size].button,
        style,
        { ...(isDisabled && { opacity: 0.5 }) },
      ]}
      {...rest}>
      {isLoading ? (
        <Spinner />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {leftIcon && <View style={{ marginRight: 6 }}>{leftIcon}</View>}
          <Text
            style={[
              buttonStyles[variant].title,
              buttonSizes[size].title,
              textStyle,
            ]}>
            {children || title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(Button);
