import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import PlusButton from './PlusButton';

const OpenModalButton = ({ route }: { route: keyof RootStackParamList }) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate(route);
  };

  return (
    <View style={styles.button}>
      <PlusButton onPress={handlePress} />
    </View>
  );
};

export default OpenModalButton;

const styles = StyleSheet.create({
  button: {
    zIndex: 10,
    position: 'absolute',
    bottom: 12,
    right: 16,
  },
});
