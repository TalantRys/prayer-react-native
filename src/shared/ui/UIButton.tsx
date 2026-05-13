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
  variant?: 'primary' | 'secondary' | 'tertiary';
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
  disabled: isDisabled,
  children,
  ...props
}: PropsWithChildren<UIButtonProps>) => {
  const ButtonState = useMemo(() => {
    let initial,
      pressed,
      disabled = null;

    switch (variant) {
      case 'primary':
        initial = COLORS.primary[800];
        pressed = COLORS.primary[700];
        disabled = COLORS.primary[500];
        break;
      case 'secondary':
        initial = COLORS.primary[300];
        pressed = COLORS.primary[600];
        disabled = COLORS.primary[300];
        break;
      case 'tertiary':
        initial = COLORS.primary[100];
        pressed = COLORS.primary[600];
        disabled = COLORS.primary[300];
        break;
    }

    return {
      initial,
      pressed,
      disabled,
    };
  }, [variant]);

  const textColorMemo = useMemo(
    () => (variant === 'primary' ? 100 : isDisabled ? 600 : 800),
    [variant, isDisabled],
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
          isDisabled && {
            backgroundColor: ButtonState.disabled,
            pointerEvents: 'none',
          },
          styles.root,
          typeof style === 'function' ? style({ pressed }) : style,
        ],
    [radius, state, ButtonState, isDisabled, style],
  );

  const IconElement =
    icon &&
    icon({
      color: COLORS.primary[textColorMemo],
    });

  return (
    <Pressable style={styleMemo} {...props}>
      {state === 'loading' ? (
        <UILoader
          size={'medium'}
          dark={
            variant === 'secondary' || variant === 'tertiary' ? true : false
          }
        />
      ) : (
        <>
          {children && (
            <UIText
              color={textColorMemo}
              variant={textVariant}
              textAlign={'center'}
              style={[state === 'exit' && { color: COLORS.additional.error }]}
            >
              {children}
            </UIText>
          )}
          {IconElement}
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
