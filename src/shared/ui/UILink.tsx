import { Link, LinkProps } from '@react-navigation/native';
import { COLORS, TYPOGRAPHY } from '@shared/styles';
import React, { useState } from 'react';
import { StyleSheet, TextProps } from 'react-native';

type UILinkProps<RouteName extends keyof RootStackParamList> = LinkProps<
  RootStackParamList,
  RouteName
>;

const UILink = <RouteName extends keyof RootStackParamList>({
  disabled,
  style,
  ...props
}: UILinkProps<RouteName> & TextProps) => {
  const [isPressed, setIsPressed] = useState(false);

  const TypedLink = Link as React.ComponentType<
    UILinkProps<RouteName> & TextProps
  >;

  return (
    <TypedLink
      {...props}
      suppressHighlighting={true}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      disabled={disabled}
      style={[
        styles.root,
        isPressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    />
  );
};

export default UILink;

const styles = StyleSheet.create({
  root: { ...TYPOGRAPHY.body1Medium },
  pressed: {
    color: COLORS.additional.error,
  },
  disabled: {
    color: COLORS.primary[600],
  },
});
