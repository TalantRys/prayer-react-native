import { StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { Link } from '@react-navigation/native';
import { COLORS, TYPOGRAPHY } from '@shared/styles';

type UILinkProps = React.ComponentPropsWithRef<typeof Link>;

const UILink = ({ disabled, style, ...props }: UILinkProps) => {
  const [isPressed, setIsPressed] = useState(false);
  return (
    <Link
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
