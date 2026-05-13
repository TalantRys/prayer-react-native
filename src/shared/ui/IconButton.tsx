import { COLORS } from '@shared/styles';
import React, { FC, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { SvgProps } from 'react-native-svg';
import UIButton, { UIButtonProps } from './UIButton';

interface IconButtonProps extends Omit<UIButtonProps, 'children'> {
  size?: 's' | 'm' | 'l' | 'xl' | 'xxl';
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
        width: iconSizeMemo,
        height: iconSizeMemo,
        ...svgProps,
      });
    return Wrapped;
  }, [icon, iconSizeMemo]);

  let variantShadow: IconButtonProps['shadow'] = false;

  switch (props.variant) {
    case 'tertiary':
      variantShadow = 'shadow1';
      break;
    case 'primary':
      variantShadow = 'shadow2';
      break;
  }
  return (
    <UIButton
      icon={iconForButton}
      style={[
        // variantShadow && styles[variantShadow],
        !shadow ? variantShadow && styles[variantShadow] : styles[shadow],
        styles[size],
      ]}
      radius={radius}
      {...props}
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
  s: {
    width: 34,
    height: 34,
  },
  m: {
    width: 42,
    height: 42,
  },
  l: {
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
