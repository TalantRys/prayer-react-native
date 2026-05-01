import { Button, Text } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { View } from 'react-native';

export default function Registration() {
  const navigation = useNavigation();

  return (
    <View>
      <Text>Registration</Text>
      <Button onPress={() => navigation.goBack()}>goBack</Button>
    </View>
  );
}
