import { StyleSheet } from 'react-native';
import React, { FC, useState } from 'react';
import UIButton, { UIButtonProps } from './UIButton';
import { CheckSubscribe } from './icons';
import { COLORS } from '@shared/styles';
import { SvgProps } from 'react-native-svg';

interface SubscribeButtonProps extends UIButtonProps {
  title?: string;
  subscribed?: boolean;
  subscribedTitle?: string;
}

const Icon: FC<SvgProps> = svgProps => (
  <CheckSubscribe {...svgProps} width={16} height={16} />
);

const SubscribeButton = ({
  title = 'Follow',
  subscribed = false,
  subscribedTitle = 'Following',
  state,
  ...props
}: SubscribeButtonProps) => {
  const [isSubscribe, setIsSubscribe] = useState(subscribed);

  const handlePress = () => {
    setIsSubscribe(!isSubscribe);
  };
  return (
    <UIButton
      onPress={handlePress}
      style={({ pressed }) => [
        styles.root,
        pressed && styles.pressed,
        state === 'loading' && styles.loading,
        isSubscribe && styles.subscribed,
      ]}
      icon={isSubscribe ? Icon : undefined}
      variant={'secondary'}
      state={state}
      {...props}
    >
      <>{isSubscribe ? subscribedTitle : title}</>
    </UIButton>
  );
};

export default SubscribeButton;

const styles = StyleSheet.create({
  root: {
    borderWidth: 2,
    borderColor: COLORS.primary[300],
  },
  loading: {
    backgroundColor: COLORS.primary[100],
  },
  pressed: {
    borderColor: COLORS.primary[600],
  },
  subscribed: {
    backgroundColor: COLORS.primary[100],
  },
});
