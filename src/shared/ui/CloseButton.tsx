import React from 'react';
import IconButton, { IconButtonProps } from './IconButton';
import { Close } from './icons';

export default function CloseButton<T extends IconButtonProps>({
  size,
  variant,
  ...props
}: T) {
  return (
    <IconButton
      {...props}
      icon={Close}
      size={size || 'small'}
      variant={variant || 'secondary'}
    />
  );
}
