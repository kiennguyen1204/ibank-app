import { View, TouchableOpacity, ViewStyle } from 'react-native';

// Components
import { ChevronLeftIcon } from '../icons';
import TextCustom from '../Text';

// Styles
import { styles } from './style';

interface SubHeaderProps {
  title: string;
  onBackPress?: () => void;
  showBackButton?: boolean;
  style?: ViewStyle;
}

const SubHeader = ({
  title,
  onBackPress,
  showBackButton = true,
  style,
}: SubHeaderProps) => {
  return (
    <View style={[styles.container, style]}>
      {showBackButton && (
        <TouchableOpacity
          onPress={onBackPress}
          activeOpacity={0.7}
          testID="subheader-back-button">
          <ChevronLeftIcon width={16} height={16} />
        </TouchableOpacity>
      )}

      <TextCustom size="md" style={styles.title}>
        {title}
      </TextCustom>
    </View>
  );
};

export default SubHeader;
