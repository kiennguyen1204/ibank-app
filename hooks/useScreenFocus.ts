import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';

export const useScreenFocus = () => {
  const navigation = useNavigation();

  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const focusListener = ({ type }: { type: string }) => {
      if (type === 'focus') {
        setIsFocused(true);
      }
    };

    const blurListener = ({ type }: { type: string }) => {
      if (type === 'blur') {
        setIsFocused(false);
      }
    };

    navigation.addListener('focus', focusListener);

    navigation.addListener('blur', blurListener);

    return () => {
      navigation.removeListener('focus', focusListener);
      navigation.removeListener('blur', blurListener);
    };
  }, []);

  return isFocused;
};
