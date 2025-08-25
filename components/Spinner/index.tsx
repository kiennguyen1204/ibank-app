import { memo } from 'react';
import { ActivityIndicator, ActivityIndicatorProps } from 'react-native';

// Themes
import { colors } from '@/themes';

type SpinnerProps = ActivityIndicatorProps & {
  size?: string;
  color?: string;
};

const Spinner = ({
  size = 'small',
  color = colors.light,
  ...rest
}: SpinnerProps) => (
  <ActivityIndicator testID="spinner" size={size} color={color} {...rest} />
);

export default memo(Spinner);
