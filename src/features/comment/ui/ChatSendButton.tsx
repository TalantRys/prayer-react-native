import React from 'react';
import { IconButton, PaperAirplane } from '@shared/ui';
import { IconButtonProps } from '@shared/ui/IconButton';

export default function ChatSendButton<T extends IconButtonProps>({
  size,
  variant,
  shadow,
  radius,
  ...props
}: T) {
  return (
    <IconButton
      {...props}
      icon={PaperAirplane}
      size={size || 'xl'}
      radius={radius || 'radius4'}
      variant={variant || 'primary'}
      shadow={shadow || false}
    />
  );
}
