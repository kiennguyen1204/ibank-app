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
}

const SubHeader = ({ title, onBackPress, style }: SubHeaderProps) => {
  return (
    <View style={[styles.container, style]}>
      {onBackPress && (
        <TouchableOpacity
          onPress={onBackPress}
          activeOpacity={0.7}
          testID="subheader-back-button">
          <ChevronLeftIcon width={16} height={16} color={colors.dark} />
        </TouchableOpacity>
      )}

      <TextCustom size="md" style={styles.title}>
        {title}
      </TextCustom>
    </View>
  );
};

export default SubHeader;
