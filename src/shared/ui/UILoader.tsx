import React, { FC } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import { LoadingDark, LoadingWhite } from './icons';
import { SvgProps } from 'react-native-svg';

interface LoaderProps extends SvgProps {
  size?: 'small' | 'medium' | 'large';
  dark?: boolean;
}
const UILoader: FC<LoaderProps> = ({
  size = 'medium',
  dark,
  style,
  ...props
}) => {
  const Loader = dark ? LoadingDark : LoadingWhite;

  const spin = new Animated.Value(0);

  Animated.loop(
    Animated.timing(spin, {
      toValue: 1,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
  ).start();

  return (
    <Animated.View
      style={[
        styles.root,
        {
          width: styles[size].width,
          height: styles[size].height,
          transform: [
            {
              rotate: spin.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '360deg'],
              }),
            },
            { perspective: 1000 },
          ],
        },
      ]}
    >
      <Loader
        width={styles[size].width}
        height={styles[size].height}
        style={[styles.loader, style]}
        {...props}
      />
    </Animated.View>
  );
};

export default UILoader;

const styles = StyleSheet.create({
  root: {
    // flex: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {},
  small: {
    width: 18,
    height: 18,
  },
  medium: {
    width: 22,
    height: 22,
  },
  large: {
    width: 24,
    height: 24,
  },
});
