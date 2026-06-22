import React, { FunctionComponent } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgProps } from 'react-native-svg';
import UIText from './UIText';

interface EmptyDataProps {
  Icon: FunctionComponent<SvgProps>;
  text: string;
}
const EmptyData: FunctionComponent<EmptyDataProps> = ({ Icon, text }) => {
  return (
    <View style={styles.root}>
      <Icon width={177} height={177} />
      <UIText variant={'headline3Regular'}>{text}</UIText>
    </View>
  );
};

export default EmptyData;

const styles = StyleSheet.create({
  root: {
    gap: 20,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
