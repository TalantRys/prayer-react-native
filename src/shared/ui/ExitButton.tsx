import React from 'react';
import IconButton, { IconButtonProps } from './IconButton';
import { Exit } from './icons';

export default function ExitButton<T extends IconButtonProps>({
  size,
  variant,
  ...props
}: T) {
  return (
    <IconButton
      {...props}
      icon={Exit}
      size={size || 'medium'}
      variant={variant || 'tertiary'}
    />
  );
}
