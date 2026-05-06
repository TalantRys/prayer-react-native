import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Text, TextStyle, type TextProps } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../styles';

export interface UITextProps extends TextProps {
  color?: keyof typeof COLORS.primary;
  textAlign?: TextStyle['textAlign'];
  variant?: keyof typeof TYPOGRAPHY;
}

function UIText({
  color,
  textAlign,
  style,
  variant,
  ...props
}: UITextProps) {
  const { colors: themeColors } = useTheme();
  return (
    <Text
      {...props}
      style={[
        {
          color: color ? COLORS.primary[color] : themeColors.text,
          textAlign,
        },
        TYPOGRAPHY[variant ?? 'body1Medium'],
        style,
      ]}
    />
  );
}

export default UIText;
