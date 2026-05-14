import { IconButtonProps } from '@shared/ui/IconButton';
import { PrayArms, IconButton } from '@shared/ui';
import React from 'react';

export default function PrayButton<T extends IconButtonProps>({
  size,
  variant,
  shadow,
  ...props
}: T) {
  return (
    <IconButton
      {...props}
      icon={PrayArms}
      size={size || 'large'}
      variant={variant || 'secondary'}
      shadow={shadow || false}
    />
  );
}
