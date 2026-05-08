import React, { PropsWithChildren } from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';
import UIText from './UIText';
import { COLORS, RADIUS, TYPOGRAPHY } from '@shared/styles';
import UILoader from './UILoader';

export interface UIButtonProps extends PressableProps {
  radius?: keyof typeof RADIUS;
  variant?: 'primary' | 'secondary';
  textVariant?: keyof typeof TYPOGRAPHY;
  state?: 'initial' | 'loading' | 'exit';
}

function UIButton({
  radius,
  variant = 'primary',
  textVariant,
  state = 'initial',
  style,
  children,
  ...props
}: PropsWithChildren<UIButtonProps>) {
  const ButtonState = {
    initial: variant === 'primary' ? COLORS.primary[800] : COLORS.primary[300],
    pressed: variant === 'primary' ? COLORS.primary[700] : COLORS.primary[600],
    disabled: variant === 'primary' ? COLORS.primary[500] : COLORS.primary[300],
  };

  return (
    <Pressable
      style={({ pressed }) => [
        {
          borderRadius: RADIUS[radius ?? 'radius6'],
          backgroundColor: pressed ? ButtonState.pressed : ButtonState.initial,
        },
        props.disabled && {
          backgroundColor: ButtonState.disabled,
        },
        styles.root,
        style,
      ]}
      {...props}
    >
      {state === 'loading' ? (
        <UILoader
          size={'medium'}
          dark={variant === 'secondary' ? true : false}
        />
      ) : (
        <UIText
          color={variant === 'primary' ? 100 : props.disabled ? 600 : 800}
          variant={textVariant}
          textAlign={'center'}
          style={
            state === 'exit' ? { color: COLORS.additional.error } : undefined
          }
        >
          {children}
        </UIText>
      )}
    </Pressable>
  );
}

export default UIButton;

const styles = StyleSheet.create({
  root: {
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
});
