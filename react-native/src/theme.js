import palette from '../../shared/colors.json';
import { MD3LightTheme, configureFonts } from 'react-native-paper';
export const fonts = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semibold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
};
const base = {
  fontFamily: fonts.regular,
  fontWeight: 'normal',
  letterSpacing: 0,
};
export const theme = {
  ...MD3LightTheme,
  roundness: 2.5,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.primary,
    background: palette.background,
    surface: palette.surface,
    onPrimary: palette.onPrimary,
    onBackground: palette.text,
    surfaceVariant: palette.surfaceMuted,
    outlineVariant: palette.border,
    primaryContainer: palette.primarySoft,
    onPrimaryContainer: palette.heading,
    secondary: palette.primary,
    onSurface: palette.text,
    onSurfaceVariant: palette.muted,
    outline: palette.outline,
    secondaryContainer: palette.primarySoft,
    onSecondaryContainer: palette.heading,
    error: palette.error,
  },
  fonts: configureFonts({
    config: {
      bodyLarge: { ...base, fontSize: 16, lineHeight: 24 },
      bodyMedium: { ...base, fontSize: 15, lineHeight: 22 },
      labelLarge: {
        ...base,
        fontFamily: fonts.semibold,
        fontSize: 15,
        lineHeight: 20,
      },
      titleLarge: {
        ...base,
        fontFamily: fonts.bold,
        fontSize: 21,
        lineHeight: 28,
        letterSpacing: -0.45,
      },
    },
  }),
};
