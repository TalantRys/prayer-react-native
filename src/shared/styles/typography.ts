import { TextStyle } from 'react-native';

export const FONTFAMILY = 'Outfit Regular';
export const LINEHEIGHT = 1.4;

export function createTypography(
  fontSize: number,
  fontWeight?: string,
): TextStyle {
  return {
    fontSize,
    fontFamily: fontWeight ? `Outfit ${fontWeight}` : FONTFAMILY,
    lineHeight: fontSize * LINEHEIGHT,
  };
}

export const TYPOGRAPHY = {
  title1Bold: createTypography(28, 'Bold'),

  title2SemiBold: createTypography(28, 'SemiBold'),

  headline1Semibold: createTypography(20, 'SemiBold'),

  headline2Medium: createTypography(18, 'Medium'),

  headline3Regular: createTypography(18, 'Regular'),

  headline4Semibold: createTypography(16, 'SemiBold'),

  body1Medium: createTypography(16, 'Medium'),

  body2Regular: createTypography(16, 'Regular'),

  body3Bold: createTypography(14, 'Bold'),

  body4Regular: createTypography(14, 'Regular'),

  caption1Regular: createTypography(12, 'Regular'),
};
