import React from 'react';
import { View, ViewStyle } from 'react-native';
import { SPACING } from '@shared/styles';
interface SpacerProps {
  flex?: number;
  size?:
    | (typeof SPACING)[keyof typeof SPACING]
    | ViewStyle['width']
    | ViewStyle['height'];
  horizontal?: boolean;
}

const Spacer = ({ flex = 0, horizontal = false, size }: SpacerProps) => {
  const defaultValue = 'auto';

  return (
    <View
      style={{
        flex,
        width: horizontal ? size : defaultValue,
        height: !horizontal ? size : defaultValue,
      }}
    />
  );
};

export default Spacer;
