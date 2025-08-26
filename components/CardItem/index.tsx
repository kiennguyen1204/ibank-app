import { Image } from 'expo-image';

import { View, TouchableOpacity } from 'react-native';

// Themes
import { colors } from '@/themes';

import styles from './styles';

// Components
import TextCustom from '../Text';

interface CardItemProps {
  icon: string;
  title: string;
  onPress?: () => void;
  style?: object;
}

const CardItem = ({ icon, title, onPress, style }: CardItemProps) => {
  return (
    <TouchableOpacity
      style={[styles.card, style]}
      activeOpacity={0.85}
      onPress={onPress}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={`Tap to ${title}`}>
      <View style={styles.iconContainer}>
        <Image source={icon} style={styles.iconImage} contentFit="contain" />
      </View>
      <TextCustom
        fontFamily="medium"
        color={colors.text.label}
        style={styles.title}>
        {title}
      </TextCustom>
    </TouchableOpacity>
  );
};

export default CardItem;
