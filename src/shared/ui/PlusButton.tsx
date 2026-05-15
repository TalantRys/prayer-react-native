import React from 'react';
import { Plus } from './icons';
import IconButton, { IconButtonProps } from './IconButton';

export default function PlusButton<T extends IconButtonProps>({
  ...props
}: T) {
  return (
    <IconButton
      {...props}
      icon={Plus}
    />
  );
}
