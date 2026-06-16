import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SafeContainer = ({ style, children }: ViewProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
        styles.root,
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default SafeContainer;

const styles = StyleSheet.create({ root: { flex: 1 } });
