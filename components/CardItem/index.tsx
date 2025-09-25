import { Image } from 'expo-image';
import { memo } from 'react';

import { View, TouchableOpacity } from 'react-native';

// Themes
import { colors } from '@/themes';

// Constants
import { IMAGES } from '@/constants';

import styles from './styles';

// Components
import TextCustom from '../Text';

interface CardItemProps {
  icon: string;
  title: string;
  onPress?: () => void;
  style?: object;
}

// Icon mapping for string icon names to actual image sources
const getIconSource = (iconName: string) => {
  const iconMap: Record<string, any> = {
    wallet: IMAGES.WALLET,
    transfer: IMAGES.TRANSFER,
    transaction: IMAGES.TRANSACTION,
    credit: IMAGES.CREDIT,
    withdraw: IMAGES.WITHDRAW,
    save: IMAGES.SAVE,
    mobile: IMAGES.MOBILE,
    beneficiary: IMAGES.BENEFICIARY,
    bill: IMAGES.BILL,
  };

  return iconMap[iconName] || IMAGES.WALLET; // fallback to wallet icon
};

const CardItem = ({ icon, title, onPress, style }: CardItemProps) => {
  const iconSource = getIconSource(icon);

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
        <Image
          source={iconSource}
          style={styles.iconImage}
          contentFit="contain"
        />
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

export default memo(CardItem);
