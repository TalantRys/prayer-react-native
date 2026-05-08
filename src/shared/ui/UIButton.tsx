import React, { FC, PropsWithChildren, useMemo } from 'react';
import {
  Pressable,
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import UIText from './UIText';
import { COLORS, RADIUS, TYPOGRAPHY } from '@shared/styles';
import UILoader from './UILoader';
import { SvgProps } from 'react-native-svg';

export interface UIButtonProps extends PressableProps {
  radius?: keyof typeof RADIUS;
  variant?: 'primary' | 'secondary';
  textVariant?: keyof typeof TYPOGRAPHY;
  state?: 'initial' | 'loading' | 'exit';
  icon?: FC<SvgProps>;
}

const UIButton = ({
  radius,
  variant = 'primary',
  textVariant,
  state = 'initial',
  style,
  icon,
  disabled,
  children,
  ...props
}: PropsWithChildren<UIButtonProps>) => {
  const ButtonState = useMemo(
    () => ({
      initial:
        variant === 'primary' ? COLORS.primary[800] : COLORS.primary[300],
      pressed:
        variant === 'primary' ? COLORS.primary[700] : COLORS.primary[600],
      disabled:
        variant === 'primary' ? COLORS.primary[500] : COLORS.primary[300],
    }),
    [variant],
  );

  const textColorMemo = useMemo(
    () => (variant === 'primary' ? 100 : disabled ? 600 : 800),
    [variant, disabled],
  );

  const styleMemo = useMemo(
    () =>
      ({ pressed }: PressableStateCallbackType): StyleProp<ViewStyle> =>
        [
          {
            borderRadius: RADIUS[radius ?? 'radius6'],
            backgroundColor: pressed
              ? ButtonState.pressed
              : ButtonState.initial,
          },
          state === 'loading' && {
            pointerEvents: 'none',
          },
          disabled && {
            backgroundColor: ButtonState.disabled,
            pointerEvents: 'none',
          },
          styles.root,
          typeof style === 'function' ? style({ pressed }) : style,
        ],
    [radius, state, ButtonState, disabled, style],
  );

  return (
    <Pressable style={styleMemo} {...props}>
      {state === 'loading' ? (
        <UILoader
          size={'medium'}
          dark={variant === 'secondary' ? true : false}
        />
      ) : (
        <>
          <UIText
            color={textColorMemo}
            variant={textVariant}
            textAlign={'center'}
            style={[state === 'exit' && { color: COLORS.additional.error }]}
          >
            {children}
          </UIText>
          {icon &&
            icon({
              color: COLORS.primary[textColorMemo],
              width: 16,
              height: 16,
            })}
        </>
      )}
    </Pressable>
  );
};

export default UIButton;

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
});
