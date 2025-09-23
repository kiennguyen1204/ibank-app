import { View, TouchableOpacity, ViewStyle } from 'react-native';

// Components
import { ChevronLeftIcon } from '../icons';
import TextCustom from '../Text';

// Styles
import { styles } from './style';
import { colors } from '@/themes';

interface SubHeaderProps {
  title: string;
  onBackPress?: () => void;
  style?: ViewStyle;
  titleColor?: string;
}

const SubHeader = ({
  title,
  onBackPress,
  style,
  titleColor,
}: SubHeaderProps) => {
  return (
    <View style={[styles.container, style]}>
      {onBackPress && (
        <TouchableOpacity
          onPress={onBackPress}
          accessibilityLabel="Back"
          accessibilityRole="button"
          accessibilityHint="Return to the previous screen."
          activeOpacity={0.7}
          testID="subheader-back-button">
          <ChevronLeftIcon
            width={16}
            height={16}
            color={titleColor ?? colors.dark}
          />
        </TouchableOpacity>
      )}

      <TextCustom
        accessibilityRole="header"
        size="md"
        style={[styles.title, { color: titleColor }]}>
        {title}
      </TextCustom>
    </View>
  );
};

export default SubHeader;
