import React from 'react';
import { Back } from './icons';
import IconButton, { IconButtonProps } from './IconButton';

export default function BackButton<T extends IconButtonProps>({
  size,
  variant,
  ...props
}: T) {
  return (
    <IconButton
      {...props}
      icon={Back}
      size={size || 'medium'}
      variant={variant || 'tertiary'}
    />
  );
}
