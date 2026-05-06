import { COLORS } from '@shared/styles';
import React from 'react';
import { View, ViewProps } from 'react-native';

export interface UIViewProps extends ViewProps {}

function UIView({ style, ...props }: UIViewProps) {
  return (
    <View
      style={[
        {
          backgroundColor: COLORS.primary[100],
        },
        style,
      ]}
      {...props}
    />
  );
}

export default UIView;
