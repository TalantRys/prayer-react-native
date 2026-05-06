import { Button, Text } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Registration() {
  const navigation = useNavigation();

  return (
    <SafeAreaView>
      <Text>Registration</Text>
      <Button onPress={() => navigation.goBack()}>goBack</Button>
    </SafeAreaView>
  );
}
