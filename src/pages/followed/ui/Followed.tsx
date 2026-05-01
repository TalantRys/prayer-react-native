import { Button, Text } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { View } from 'react-native';

export default function Followed() {
  const navigation = useNavigation();

  return (
    <View>
      <Text>Followed</Text>
      <Button onPress={() => navigation.goBack()}>goBack</Button>
    </View>
  );
}
