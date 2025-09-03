import { StyleSheet, TextStyle, ViewStyle } from 'react-native';

// Themes
import {
  colors,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
} from '@/themes';

// Interfaces
import { ButtonSize, ButtonVariant } from '@/interfaces';

export const buttonStyles: Record<
  ButtonVariant,
  {
    button: ViewStyle;
    title: TextStyle;
  }
> = {
  primary: StyleSheet.create({
    button: {
      borderRadius: 16,
      backgroundColor: colors.primary,
    },

    title: {
      color: colors.light,
      fontWeight: fontWeights.medium,
      fontFamily: fontFamilies.medium,
    },
  }),

  secondary: StyleSheet.create({
    button: {
      borderRadius: 16,
      backgroundColor: colors.light,
    },

    title: {
      color: colors.primary,
      fontFamily: fontFamilies.light,
    },
  }),

  text: StyleSheet.create({
    button: {},
    title: {
      color: colors.primary,
      fontWeight: 600,
    },
  }),

  link: StyleSheet.create({
    button: {},
    title: {
      color: colors.primary,
      fontFamily: fontFamilies.light,
      textDecorationLine: 'underline',
    },
  }),
};

export const buttonSizes: Record<
  ButtonSize,
  {
    button: ViewStyle;
    title: TextStyle;
  }
> = {
  xs: StyleSheet.create({
    button: {},

    title: {
      fontSize: fontSizes.lg,
      lineHeight: lineHeights.xs,
    },
  }),

  base: StyleSheet.create({
    button: {
      minHeight: 44,
      width: '100%',
    },

    title: {
      fontSize: fontSizes.base,
      lineHeight: lineHeights.xl,
    },
  }),

  md: StyleSheet.create({
    button: {
      minHeight: 59,
    },
    title: {
      fontSize: fontSizes.xl,
      lineHeight: lineHeights.lg,
    },
  }),

  xl: StyleSheet.create({
    button: {
      minHeight: 44,
    },

    title: {
      fontSize: fontSizes.base,
      lineHeight: lineHeights.xl,
    },
  }),
};

export const buttonBaseStyles: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
};
