import { COLORS } from '@shared/styles';
import React, { FC, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { SvgProps } from 'react-native-svg';
import UIButton, { UIButtonProps } from './UIButton';

export interface IconButtonProps extends Omit<UIButtonProps, 'children'> {
  size?: 'small' | 'medium' | 'large' | 'xl' | 'xxl';
  shadow?: 'shadow1' | 'shadow2' | false;
}

const IconButton = ({
  icon,
  shadow = false,
  size = 'xxl',
  radius = 'radiusMax',
  ...props
}: IconButtonProps) => {
  const iconSizeMemo = useMemo(
    () => (size !== 'xl' && size !== 'xxl' ? 18 : 24),
    [size],
  );

  const iconForButton = useMemo(() => {
    if (!icon) return undefined;
    const Wrapped: FC<SvgProps> = svgProps =>
      icon({
        ...svgProps,
        width: iconSizeMemo,
        height: iconSizeMemo,
      });
    return Wrapped;
  }, [icon, iconSizeMemo]);

  const variantShadow: IconButtonProps['shadow'] = useMemo(() => {
    switch (props.variant) {
      case 'tertiary':
        return 'shadow1';
      case 'primary':
        return 'shadow2';
      default:
        return false;
    }
  }, [props.variant]);

  return (
    <UIButton
      {...props}
      icon={iconForButton}
      style={[
        !shadow ? variantShadow && styles[variantShadow] : styles[shadow],
        styles[size],
      ]}
      radius={radius}
    />
  );
};

export default IconButton;

const styles = StyleSheet.create({
  shadow1: {
    boxShadow: COLORS.shadow1,
  },
  shadow2: {
    boxShadow: COLORS.shadow2,
  },
  small: {
    width: 34,
    height: 34,
  },
  medium: {
    width: 42,
    height: 42,
  },
  large: {
    width: 46,
    height: 46,
  },
  xl: {
    width: 48,
    height: 48,
  },
  xxl: {
    width: 65,
    height: 65,
  },
});
