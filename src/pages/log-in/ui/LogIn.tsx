import { Button, Text } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { View } from 'react-native';

export default function LogIn() {
  const navigation = useNavigation();
  return (
    <View>
      <Text>LogIn</Text>
      <Button onPress={() => navigation.navigate('Registration')}>
        Registration
      </Button>
    </View>
  );
}
