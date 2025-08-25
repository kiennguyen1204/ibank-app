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
  variant?: ButtonVariant;
  size?: ButtonSize;
  textStyle?: StyleProp<TextStyle>;
  isLoading?: boolean;
  leftIcon?: ReactNode;
};

const Button = ({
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
      accessibilityLabel="Favorites"
      accessibilityHint="Tab to view your favorite items"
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
            {children}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(Button);
