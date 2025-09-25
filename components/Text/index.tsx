import { ColorValue, Text, TextProps } from 'react-native';
import { memo } from 'react';

// Themes
import { colors, fontFamilies, fontSizes } from '@/themes';

type FontSize = keyof typeof fontSizes;
type FontFamily = keyof typeof fontFamilies;

export interface TextCustomProps extends TextProps {
  color?: ColorValue;
  fontFamily?: FontFamily;
  size?: FontSize;
}

const TextCustom = ({
  color = colors.dark,
  fontFamily = 'regular',
  size = 'md',
  children,
  style,
  ...props
}: TextCustomProps) => {
  const textStyles = {
    color,
    fontSize: fontSizes[size] || fontSizes.md,
    fontFamily: fontFamilies[fontFamily] || fontFamilies.regular,
  };

  return (
    <Text style={style ? [textStyles, style] : textStyles} {...props}>
      {children}
    </Text>
  );
};

TextCustom.displayName = 'TextCustom';

export default memo(TextCustom);
